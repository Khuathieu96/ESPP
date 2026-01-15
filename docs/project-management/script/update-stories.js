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

// Map epic names to their keys (will be populated dynamically)
const epicMapping = {
    'Course Management': null,
    'Class Management': null,
    'Student Access': null,
    'Speaking Practice': null,
    'Review & Feedback': null,
};

// Story points field ID (common values, will try to detect)
let storyPointsFieldId = null;

async function getEpics() {
    try {
        console.log('📋 Fetching epics...\n');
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
        }

        console.log('');
        return epicMapping;
    } catch (error) {
        console.error('Error fetching epics:', error.response?.data || error.message);
        return epicMapping;
    }
}

async function findStoryPointsField() {
    try {
        console.log('🔍 Finding Story Points field...\n');
        const response = await axios.get(
            `${JIRA_HOST}/rest/api/3/field`,
            { auth }
        );

        // Common field names for story points
        const storyPointsField = response.data.find((field) =>
            field.name === 'Story Points' ||
            field.name === 'Story point estimate' ||
            field.key === 'customfield_10016' ||
            field.key === 'customfield_10026'
        );

        if (storyPointsField) {
            console.log(`✅ Found Story Points field: ${storyPointsField.id} (${storyPointsField.name})\n`);
            return storyPointsField.id;
        }

        console.log('⚠️  Story Points field not found, will skip story points\n');
        return null;
    } catch (error) {
        console.error('Error finding Story Points field:', error.response?.data || error.message);
        return null;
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
                fields: ['summary', 'key'],
            },
            { auth }
        );

        return response.data.issues || [];
    } catch (error) {
        console.error('Error fetching stories:', error.response?.data || error.message);
        return [];
    }
}

async function updateStory(issueKey, epicKey, storyPoints) {
    try {
        const fields = {};

        // Add parent epic link
        if (epicKey) {
            fields.parent = {
                key: epicKey,
            };
        }

        // Add story points
        if (storyPointsFieldId && storyPoints) {
            fields[storyPointsFieldId] = parseFloat(storyPoints);
        }

        if (Object.keys(fields).length === 0) {
            console.log(`  ⚠️  No updates for ${issueKey}`);
            return false;
        }

        await axios.put(
            `${JIRA_HOST}/rest/api/3/issue/${issueKey}`,
            { fields },
            { auth }
        );

        return true;
    } catch (error) {
        console.error(`  ❌ Error updating ${issueKey}:`, error.response?.data?.errors || error.message);
        return false;
    }
}

async function updateAllStories() {
    console.log('🚀 Starting story updates for ESPP project...\n');

    if (!JIRA_EMAIL || !JIRA_API_TOKEN) {
        console.error('❌ Error: JIRA_EMAIL and JIRA_API_TOKEN must be set in .env file');
        process.exit(1);
    }

    console.log(`📍 Jira Host: ${JIRA_HOST}`);
    console.log(`📁 Project Key: ${PROJECT_KEY}\n`);

    // Get existing epics
    await getEpics();

    // Find Story Points field
    storyPointsFieldId = await findStoryPointsField();

    // Read CSV file to get story points and epic mappings
    console.log('📄 Reading CSV file...\n');
    const csvContent = readFileSync('docs/project-management/jira-import-stories.csv', 'utf-8');
    const csvStories = parse(csvContent, {
        columns: true,
        skip_empty_lines: true,
    });

    // Create a map of story summary to story data
    const storyDataMap = {};
    csvStories.forEach((story) => {
        storyDataMap[story.Summary] = {
            epicName: story['Epic Link'],
            storyPoints: story['Story Points'],
        };
    });

    // Get all stories from Jira
    const jiraStories = await getAllStories();
    console.log(`Found ${jiraStories.length} stories in Jira\n`);

    console.log('Updating stories...\n');

    let successCount = 0;
    let failCount = 0;
    let skipCount = 0;

    for (let i = 0; i < jiraStories.length; i++) {
        const jiraStory = jiraStories[i];
        const issueKey = jiraStory.key;
        const summary = jiraStory.fields?.summary;

        if (!summary) {
            console.log(`  ⚠️  ${issueKey}: No summary found, skipping`);
            skipCount++;
            continue;
        }

        // Find matching CSV data
        const csvData = storyDataMap[summary];

        if (!csvData) {
            console.log(`  ⚠️  ${issueKey}: No CSV data found, skipping`);
            skipCount++;
            continue;
        }

        const epicKey = epicMapping[csvData.epicName];
        const storyPoints = csvData.storyPoints;

        console.log(`  Updating ${issueKey}: ${summary}`);
        console.log(`    Epic: ${csvData.epicName} → ${epicKey || 'NOT FOUND'}`);
        console.log(`    Story Points: ${storyPoints}`);

        const success = await updateStory(issueKey, epicKey, storyPoints);

        if (success) {
            successCount++;
            console.log(`  ✅ Updated successfully\n`);
        } else {
            failCount++;
            console.log(`  ❌ Update failed\n`);
        }

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('🎉 Story updates complete!\n');
    console.log('Summary:');
    console.log(`✅ Success: ${successCount} stories`);
    console.log(`❌ Failed: ${failCount} stories`);
    console.log(`⚠️  Skipped: ${skipCount} stories`);
    console.log('\nNext steps:');
    console.log('1. Verify updates in Jira Backlog');
    console.log('2. Check that epics are linked correctly');
    console.log('3. Verify story points are displayed');
    console.log('4. Ready to start Sprint 1! 🚀');
}

updateAllStories().catch(console.error);
