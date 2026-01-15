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

// Map epic names to their keys
const epicMapping = {
    'Course Management': null,
    'Class Management': null,
    'Student Access': null,
    'Speaking Practice': null,
    'Review & Feedback': null,
};

async function getEpics() {
    try {
        console.log('📋 Fetching epics...\n');
        const response = await axios.post(
            `${JIRA_HOST}/rest/api/3/search/jql`,
            {
                jql: `project=${PROJECT_KEY} AND issuetype=Epic`,
                fields: ['summary', 'key'],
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
        }

        console.log('');
        
        // Check if all epics were found
        const missingEpics = Object.keys(epicMapping).filter(key => !epicMapping[key]);
        if (missingEpics.length > 0) {
            console.log('⚠️  Missing epics:', missingEpics.join(', '));
            console.log('⚠️  Please create these epics first!\n');
        }

        return epicMapping;
    } catch (error) {
        console.error('Error fetching epics:', error.response?.data || error.message);
        return epicMapping;
    }
}

async function getAllStories() {
    try {
        console.log('📄 Fetching all stories from Jira...\n');
        const response = await axios.post(
            `${JIRA_HOST}/rest/api/3/search/jql`,
            {
                jql: `project=${PROJECT_KEY} AND issuetype=Story ORDER BY key ASC`,
                maxResults: 100,
                fields: ['summary', 'key', 'parent'],
            },
            { auth }
        );

        return response.data.issues || [];
    } catch (error) {
        console.error('Error fetching stories:', error.response?.data || error.message);
        return [];
    }
}

async function linkStoryToEpic(issueKey, epicKey) {
    try {
        await axios.put(
            `${JIRA_HOST}/rest/api/3/issue/${issueKey}`,
            {
                fields: {
                    parent: {
                        key: epicKey,
                    },
                },
            },
            { auth }
        );

        return true;
    } catch (error) {
        console.error(`  ❌ Error linking ${issueKey}:`, error.response?.data?.errors || error.response?.data || error.message);
        return false;
    }
}

async function linkAllStoriesToEpics() {
    console.log('🚀 Starting epic linking for ESPP project...\n');

    if (!JIRA_EMAIL || !JIRA_API_TOKEN) {
        console.error('❌ Error: JIRA_EMAIL and JIRA_API_TOKEN must be set in .env file');
        process.exit(1);
    }

    console.log(`📍 Jira Host: ${JIRA_HOST}`);
    console.log(`📁 Project Key: ${PROJECT_KEY}\n`);

    // Get existing epics
    await getEpics();

    // Check if all epics exist
    const missingEpics = Object.keys(epicMapping).filter(key => !epicMapping[key]);
    if (missingEpics.length > 0) {
        console.error('❌ Cannot proceed without all epics. Please create them first.');
        process.exit(1);
    }

    // Read CSV file to get epic mappings
    console.log('📄 Reading CSV file...\n');
    const csvContent = readFileSync('docs/project-management/jira-import-stories.csv', 'utf-8');
    const csvStories = parse(csvContent, {
        columns: true,
        skip_empty_lines: true,
    });

    // Create a map of story summary to epic name
    const storyEpicMap = {};
    csvStories.forEach((story) => {
        storyEpicMap[story.Summary] = story['Epic Link'];
    });

    // Get all stories from Jira
    const jiraStories = await getAllStories();
    console.log(`Found ${jiraStories.length} stories in Jira\n`);

    console.log('Linking stories to epics...\n');

    let successCount = 0;
    let failCount = 0;
    let skipCount = 0;
    let alreadyLinkedCount = 0;

    for (let i = 0; i < jiraStories.length; i++) {
        const jiraStory = jiraStories[i];
        const issueKey = jiraStory.key;
        const summary = jiraStory.fields?.summary;
        const currentParent = jiraStory.fields?.parent?.key;

        if (!summary) {
            console.log(`  ⚠️  ${issueKey}: No summary found, skipping`);
            skipCount++;
            continue;
        }

        // Find matching epic from CSV
        const epicName = storyEpicMap[summary];

        if (!epicName) {
            console.log(`  ⚠️  ${issueKey}: No epic mapping found, skipping`);
            skipCount++;
            continue;
        }

        const epicKey = epicMapping[epicName];

        if (!epicKey) {
            console.log(`  ⚠️  ${issueKey}: Epic "${epicName}" not found in Jira`);
            skipCount++;
            continue;
        }

        // Check if already linked to correct epic
        if (currentParent === epicKey) {
            console.log(`  ✓  ${issueKey}: Already linked to ${epicKey} (${epicName})`);
            alreadyLinkedCount++;
            continue;
        }

        console.log(`  🔗 Linking ${issueKey}: ${summary}`);
        console.log(`     Epic: ${epicName} (${epicKey})`);

        const success = await linkStoryToEpic(issueKey, epicKey);

        if (success) {
            successCount++;
            console.log(`  ✅ Linked successfully\n`);
        } else {
            failCount++;
            console.log(`  ❌ Link failed\n`);
        }

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('🎉 Epic linking complete!\n');
    console.log('Summary:');
    console.log(`✅ Newly linked: ${successCount} stories`);
    console.log(`✓  Already linked: ${alreadyLinkedCount} stories`);
    console.log(`❌ Failed: ${failCount} stories`);
    console.log(`⚠️  Skipped: ${skipCount} stories`);
    console.log(`\n📊 Total linked: ${successCount + alreadyLinkedCount} / ${jiraStories.length - skipCount} stories`);
    console.log('\nNext steps:');
    console.log('1. Verify epic links in Jira Backlog');
    console.log('2. Add Story Points manually to each story');
    console.log('3. Ready to start Sprint 1! 🚀');
}

linkAllStoriesToEpics().catch(console.error);
