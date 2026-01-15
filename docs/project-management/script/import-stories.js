import axios from 'axios';
import * as dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';

dotenv.config();

const JIRA_HOST = process.env.JIRA_HOST || 'https://hieulinhapps.atlassian.net';
const JIRA_EMAIL = process.env.JIRA_EMAIL || '';
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN || '';
const PROJECT_KEY = process.env.JIRA_PROJECT_KEY || 'ESPP';

const auth = {
    username: JIRA_EMAIL,
    password: JIRA_API_TOKEN,
};

// Map epic names to epic keys (you'll need to update these after epics are created)
const epicMapping = {
    'Course Management': null,
    'Class Management': null,
    'Student Access': null,
    'Speaking Practice': null,
    'Review & Feedback': null,
};

async function getEpics() {
    try {
        console.log('📋 Fetching existing epics...\n');
        const response = await axios.post(
            `${JIRA_HOST}/rest/api/3/search/jql`,
            {
                jql: `project=${PROJECT_KEY} AND issuetype=Epic`,
            },
            { auth }
        );

        if (response.data.issues && response.data.issues.length > 0) {
            response.data.issues.forEach((issue) => {
                const summary = issue.fields?.summary;
                if (summary && epicMapping.hasOwnProperty(summary)) {
                    epicMapping[summary] = issue.key;
                    console.log(`✅ Found epic: ${issue.key} - ${summary}`);
                }
            });
        } else {
            console.log('⚠️  No epics found. Stories will be created without epic links.');
        }

        console.log('');
        return epicMapping;
    } catch (error) {
        console.error('Error fetching epics:', error.response?.data || error.message);
        console.log('⚠️  Continuing without epic links...\n');
        return epicMapping;
    }
}

async function createStory(story, epicKey) {
    try {
        const fields = {
            project: {
                key: PROJECT_KEY,
            },
            summary: story.Summary,
            description: {
                type: 'doc',
                version: 1,
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: story.Description,
                            },
                        ],
                    },
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: '\n\nAcceptance Criteria:\n' + story['Acceptance Criteria'],
                            },
                        ],
                    },
                ],
            },
            issuetype: {
                name: story['Issue Type'],
            },
            priority: {
                name: story.Priority,
            },
            labels: [story.Labels],
        };

        // Add epic link if epic exists
        if (epicKey) {
            fields.parent = {
                key: epicKey,
            };
        }

        // Add story points if available
        if (story['Story Points']) {
            // Story points field ID may vary, typically customfield_10016 or customfield_10026
            // We'll try without it first, and add manually if needed
        }

        const response = await axios.post(
            `${JIRA_HOST}/rest/api/3/issue`,
            { fields },
            { auth }
        );

        return response.data.key;
    } catch (error) {
        console.error(`Error creating story "${story.Summary}":`, error.response?.data || error.message);
        throw error;
    }
}

async function importStories() {
    console.log('🚀 Starting story import for ESPP project...\n');

    if (!JIRA_EMAIL || !JIRA_API_TOKEN) {
        console.error('❌ Error: JIRA_EMAIL and JIRA_API_TOKEN must be set in .env file');
        process.exit(1);
    }

    console.log(`📍 Jira Host: ${JIRA_HOST}`);
    console.log(`📁 Project Key: ${PROJECT_KEY}\n`);

    // Get existing epics
    await getEpics();

    // Read CSV file
    console.log('📄 Reading CSV file...\n');
    const csvContent = readFileSync('docs/project-management/jira-import-stories.csv', 'utf-8');
    const stories = parse(csvContent, {
        columns: true,
        skip_empty_lines: true,
    });

    console.log(`Found ${stories.length} stories to import\n`);
    console.log('Creating stories...\n');

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < stories.length; i++) {
        const story = stories[i];
        const epicName = story['Epic Link'];
        const epicKey = epicMapping[epicName];

        if (!epicKey) {
            console.warn(`⚠️  Warning: Epic "${epicName}" not found, creating story without epic link`);
        }

        try {
            const storyKey = await createStory(story, epicKey);
            successCount++;
            console.log(`✅ Story ${i + 1}/${stories.length} created: ${storyKey} - ${story.Summary}`);
        } catch (error) {
            failCount++;
            console.error(`❌ Failed to create story ${i + 1}: ${story.Summary}`);
        }

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('\n🎉 Story import complete!');
    console.log(`✅ Success: ${successCount} stories`);
    console.log(`❌ Failed: ${failCount} stories`);
    console.log('\nNext steps:');
    console.log('1. Manually add Story Points to each story (Jira UI)');
    console.log('2. Create Sprint 1 and Sprint 2 in Backlog');
    console.log('3. Assign stories to sprints');
    console.log('4. Start Sprint 1!');
}

importStories().catch(console.error);
