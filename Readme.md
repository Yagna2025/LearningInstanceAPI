# Learning Instance API Automation using Playwright

## Overview

This project automates the Automation Anywhere Community Edition Learning Instance API using Playwright.

The automation creates a new Learning Instance with the document type **Invoice**, validates the API response, verifies important fields, and measures response time.

---

## Tech Stack

- Playwright
- JavaScript
- Node.js
- REST API
- Automation Anywhere Community Edition

---

## Project Structure

```
LearningInstanceAPI/
│
├── payloads/
│   └── learningInstance.json
│
├── tests/
│   └── learningInstance.spec.js
│
├── utils/
│   ├── apiClient.js
│   ├── auth.js
│   └── endpoints.js
│
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.js
└── README.md
```

---

## API Endpoints

The following endpoints were identified using the browser **Network** tab.

### Authentication

```
POST /v2/authentication
```

### Learning Instance

```
POST /cognitive/v3/learninginstances
```

---

## Test Flow

1. Read the X-Authorization token from `.env`
2. Send POST request to create a Learning Instance
3. Validate the response
4. Verify important response fields
5. Print Learning Instance details in the console

---

## Assertions Implemented

### HTTP Status Validation

- 200 OK
- 201 Created

### Response Time Validation

- Response time less than 5000 ms

### Response Body Validation

Verified fields include:

- id
- name
- learningInstanceVersion
- isDefault
- baseLearningInstanceId

### Functional Validation

The test verifies that:

- Learning Instance is created successfully.
- Name contains **Invoice**.
- Response contains a valid Learning Instance ID.
- Returned values match the expected payload.

---

## Sample Console Output

```
Status Code : 200

Response Time : 4200 ms

========== Learning Instance Details ==========

ID : a7febb47-08d5-44f9-97b3-a9418ad12d33

Name : Invoice_1784121962502

Version : 1

Default : true

Base Learning Instance ID : a7febb47-08d5-44f9-97b3-a9418ad12d33

===============================================

Learning Instance Created Successfully
```

---

## Environment Variables

Create a `.env` file.

Example:

```env
BASE_URL=https://community.cloud.automationanywhere.digital

TOKEN=YOUR_X_AUTHORIZATION_TOKEN
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

---

## Run Tests

```bash
npx playwright test
```

---

## View HTML Report

```bash
npx playwright show-report
```

---

## Features

- API Automation using Playwright
- Modular project structure
- Reusable API client
- Environment variable support
- JSON payload handling
- Response validation
- Response time validation
- HTML reporting

---

## Authentication Note

Automation Anywhere Community Edition uses an encrypted authentication mechanism based on a Public Key Exchange followed by authentication.

For this implementation, a valid **X-Authorization** token is supplied through the `.env` file and used for API authentication. This allows the project to focus on validating the Learning Instance API workflow.

---

## Author

**Sriram Yagna Priya**

B.Tech – Computer Science & Engineering

Automation Anywhere API Automation Assessment
