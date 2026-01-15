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

const epics = [
    {
        name: 'Course Management',
        summary: 'Course Management',
        description: 'Teachers can create, edit, and manage courses with conversation scripts. Includes course CRUD operations and script builder functionality.',
        label: 'epic-course-management',
    },
    {
        name: 'Class Management',
        summary: 'Class Management',
        description: 'Teachers can create classes, generate QR codes/links for student access. Includes class scheduling and student enrollment.',
        label: 'epic-class-management',
    },
    {
        name: 'Student Access',
        summary: 'Student Access',
        description: 'Students can access speaking practice sessions via QR code or link. No login required, instant access to practice.',
        label: 'epic-student-access',
    },
    {
        name: 'Speaking Practice',
        summary: 'Speaking Practice',
        description: 'Students engage in AI-powered conversation practice. Real-time speech-to-text, AI responses, conversation flow.',
        label: 'epic-speaking-practice',
    },
    {
        name: 'Review & Feedback',
        summary: 'Review & Feedback',
        description: 'Teachers review student submissions, provide feedback and scores. Includes transcript view and audio playback.',
        label: 'epic-review-feedback',
    },
];

async function createEpic(epic) {
    try {
        const fields = {
            project: {
                key: PROJECT_KEY,
            },
            summary: epic.summary,
            description: {
                type: 'doc',
                version: 1,
                content: [
                    {
                        type: 'paragraph',
                        content: [
                            {
                                type: 'text',
                                text: epic.description,
                            },
                        ],
                    },
                ],
            },
            issuetype: {
                name: 'Epic',
            },
            labels: [epic.label],
        };

        const response = await axios.post(
            `${JIRA_HOST}/rest/api/3/issue`,
            { fields },
            { auth }
        );

        return response.data.key;
    } catch (error) {
        console.error(`Error creating epic ${epic.name}:`, error.response?.data || error.message);
        throw error;
    }
}

async function setupJira() {
    console.log('🚀 Starting Jira setup for English Speaking Practice Platform...\n');

    if (!JIRA_EMAIL || !JIRA_API_TOKEN) {
        console.error('❌ Error: JIRA_EMAIL and JIRA_API_TOKEN must be set in .env file');
        process.exit(1);
    }

    console.log(`📍 Jira Host: ${JIRA_HOST}`);
    console.log(`📁 Project Key: ${PROJECT_KEY}\n`);

    console.log('Creating Epics...\n');

    for (let i = 0; i < epics.length; i++) {
        const epic = epics[i];
        try {
            const epicKey = await createEpic(epic);
            console.log(`✅ Epic ${i + 1} created: ${epicKey} - ${epic.name}`);
        } catch (error) {
            console.error(`❌ Failed to create epic: ${epic.name}`);
        }
    }

    console.log('\n🎉 Jira setup complete!');
    console.log('\nNext steps:');
    console.log('1. Manually set Epic Name for each created epic in Jira UI');
    console.log('2. Import jira-import-stories.csv via Jira UI');
    console.log('3. Create Sprint 1 and Sprint 2 in Backlog');
    console.log('4. Assign stories to sprints');
    console.log('5. Start Sprint 1!');
}

setupJira().catch(console.error);