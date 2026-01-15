import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const JIRA_HOST = process.env.JIRA_HOST || 'https://hieulinhapps.atlassian.net';
const JIRA_EMAIL = process.env.JIRA_EMAIL || '';
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN || '';
const PROJECT_KEY = process.env.JIRA_PROJECT_KEY || 'ESPP';

const auth = {
    username: JIRA_EMAIL,
    password: JIRA_API_TOKEN,
};

// Sprint configurations
const sprints = [
    {
        name: 'Sprint 1 - Foundation',
        goal: 'Teacher can create course with conversation script',
        startDate: '2026-01-20T09:00:00.000Z',
        endDate: '2026-02-02T18:00:00.000Z',
        stories: ['ESPP-11', 'ESPP-12', 'ESPP-13', 'ESPP-14', 'ESPP-15', 'ESPP-16', 'ESPP-17', 'ESPP-18'],
    },
    {
        name: 'Sprint 2 - Student Flow',
        goal: 'Students can access and practice via QR code',
        startDate: '2026-02-03T09:00:00.000Z',
        endDate: '2026-02-16T18:00:00.000Z',
        stories: ['ESPP-19', 'ESPP-20', 'ESPP-21', 'ESPP-22', 'ESPP-23', 'ESPP-24', 'ESPP-25', 'ESPP-26', 'ESPP-27'],
    },
];

async function getBoardId() {
    try {
        console.log('🔍 Finding Scrum board...\n');
        
        // Try to find any board for this project
        const response = await axios.get(
            `${JIRA_HOST}/rest/agile/1.0/board?projectKeyOrId=${PROJECT_KEY}`,
            { auth }
        );

        if (response.data.values && response.data.values.length > 0) {
            const boardId = response.data.values[0].id;
            console.log(`✅ Found board: ${response.data.values[0].name} (ID: ${boardId})`);
            console.log(`   Type: ${response.data.values[0].type}\n`);
            return boardId;
        } else {
            console.log('⚠️  No board found. Creating a new Scrum board...\n');
            return await createBoard();
        }
    } catch (error) {
        console.error('Error finding board:', error.response?.data || error.message);
        console.log('⚠️  Attempting to create a new board...\n');
        return await createBoard();
    }
}

async function createBoard() {
    try {
        const response = await axios.post(
            `${JIRA_HOST}/rest/agile/1.0/board`,
            {
                name: `${PROJECT_KEY} Scrum Board`,
                type: 'scrum',
                filterId: await getOrCreateFilter(),
            },
            { auth }
        );

        console.log(`✅ Created board: ${response.data.name} (ID: ${response.data.id})\n`);
        return response.data.id;
    } catch (error) {
        console.error('Error creating board:', error.response?.data || error.message);
        throw error;
    }
}

async function getOrCreateFilter() {
    try {
        // Try to get existing filter
        const response = await axios.get(
            `${JIRA_HOST}/rest/api/3/filter/search?projectKeyOrId=${PROJECT_KEY}`,
            { auth }
        );

        if (response.data.values && response.data.values.length > 0) {
            return response.data.values[0].id;
        }

        // Create a new filter
        const filterResponse = await axios.post(
            `${JIRA_HOST}/rest/api/3/filter`,
            {
                name: `${PROJECT_KEY} Board Filter`,
                jql: `project = ${PROJECT_KEY} ORDER BY Rank ASC`,
            },
            { auth }
        );

        return filterResponse.data.id;
    } catch (error) {
        console.error('Error with filter:', error.response?.data || error.message);
        throw error;
    }
}

async function createSprint(boardId, sprintConfig) {
    try {
        const response = await axios.post(
            `${JIRA_HOST}/rest/agile/1.0/sprint`,
            {
                name: sprintConfig.name,
                goal: sprintConfig.goal,
                originBoardId: boardId,
            },
            { auth }
        );

        const sprintId = response.data.id;
        console.log(`✅ Created sprint: ${sprintConfig.name} (ID: ${sprintId})`);
        return sprintId;
    } catch (error) {
        console.error(`Error creating sprint ${sprintConfig.name}:`, error.response?.data || error.message);
        throw error;
    }
}

async function getIssueId(issueKey) {
    try {
        const response = await axios.get(
            `${JIRA_HOST}/rest/api/3/issue/${issueKey}`,
            { auth }
        );
        return response.data.id;
    } catch (error) {
        console.error(`Error getting issue ${issueKey}:`, error.response?.data || error.message);
        return null;
    }
}

async function moveIssuesToSprint(sprintId, issueKeys) {
    try {
        console.log(`  Moving ${issueKeys.length} stories to sprint...`);
        
        // Get issue IDs for all stories
        const issueIds = [];
        for (const key of issueKeys) {
            const id = await getIssueId(key);
            if (id) {
                issueIds.push(id);
            } else {
                console.warn(`  ⚠️  Could not find issue: ${key}`);
            }
        }

        if (issueIds.length === 0) {
            console.warn('  ⚠️  No valid issues to move');
            return;
        }

        await axios.post(
            `${JIRA_HOST}/rest/agile/1.0/sprint/${sprintId}/issue`,
            {
                issues: issueIds,
            },
            { auth }
        );

        console.log(`  ✅ Moved ${issueIds.length} stories to sprint\n`);
    } catch (error) {
        console.error('  Error moving issues to sprint:', error.response?.data || error.message);
    }
}

async function createSprints() {
    console.log('🚀 Starting sprint creation for ESPP project...\n');

    if (!JIRA_EMAIL || !JIRA_API_TOKEN) {
        console.error('❌ Error: JIRA_EMAIL and JIRA_API_TOKEN must be set in .env file');
        process.exit(1);
    }

    console.log(`📍 Jira Host: ${JIRA_HOST}`);
    console.log(`📁 Project Key: ${PROJECT_KEY}\n`);

    try {
        // Get the board ID
        const boardId = await getBoardId();

        console.log('Creating sprints...\n');

        // Create Sprint 1
        const sprint1Id = await createSprint(boardId, sprints[0]);
        await moveIssuesToSprint(sprint1Id, sprints[0].stories);

        // Create Sprint 2
        const sprint2Id = await createSprint(boardId, sprints[1]);
        await moveIssuesToSprint(sprint2Id, sprints[1].stories);

        console.log('🎉 Sprint creation complete!\n');
        console.log('Summary:');
        console.log(`✅ Sprint 1: ${sprints[0].stories.length} stories (31 story points)`);
        console.log(`✅ Sprint 2: ${sprints[1].stories.length} stories (29 story points)`);
        console.log('\nNext steps:');
        console.log('1. Go to Jira Backlog to view your sprints');
        console.log('2. Add Story Points to each story');
        console.log('3. Link stories to Epics');
        console.log('4. Assign team members');
        console.log('5. Start Sprint 1 when ready! 🚀');
    } catch (error) {
        console.error('\n❌ Failed to create sprints');
        process.exit(1);
    }
}

createSprints().catch(console.error);
