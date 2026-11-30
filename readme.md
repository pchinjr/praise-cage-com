
# Praise Cage

**Praise Cage** is a unique web application that transforms Nicolas Cage's filmography and television work into creative programming challenges and coding projects. Built with the Architect Framework and deployed on AWS, this site serves as both a tribute to the legendary actor and an innovative approach to programming education.

## What Makes This Special

Each Nicolas Cage film or television project becomes a themed coding challenge that cleverly ties programming concepts to its story. From "The Rock" becoming an "Alcatraz Escape: Tactical Training Simulator" to "Con Air" inspiring aircraft control systems, every project makes learning code more engaging through cinematic storytelling.

## Current Status

- **Movie and TV projects** currently implemented
- Dynamic markdown-to-HTML conversion with movie poster integration
- Responsive, modern UI with clean project navigation
- Serverless architecture for scalable deployment

## Project Structure

- **src/http/**: Lambda function handlers for routes (`/` and `/project/:id`)
- **src/views/**: View templates, layouts, and project markdown files
- **src/views/projects/**: 100+ markdown files, each representing a Cage film project
- **node_modules/**: Project dependencies including Arcdown for markdown processing

## Current and Upcoming Projects

The collection includes current and upcoming IMDb-listed projects, including:

- **Parish** - Upcoming project
- **Untitled Longlegs Project** - Upcoming project
- **True Detective** - TV series
- **Spider-Noir** - TV series

*Note: This list will be updated as new Nicolas Cage films are released or discovered.*

## Technical Architecture

- **Framework**: Architect Framework for serverless AWS deployment
- **Runtime**: ES modules (.mjs) with Node.js
- **Content Processing**: Arcdown for markdown-to-HTML conversion with frontmatter support
- **Styling**: Clean, responsive CSS with hover effects and mobile optimization
- **Deployment**: AWS Lambda functions with API Gateway integration

## Key Dependencies

- **@architect/architect**: Core framework for serverless deployment
- **arcdown**: Markdown processing with frontmatter parsing
- **@architect/plugin-storage-public**: S3 integration for static assets
- **gray-matter**: YAML frontmatter parsing for movie metadata
- **axios & cheerio**: Web scraping tools for content generation

## Setup

1. Clone the repository:
    ```sh
    git clone https://github.com/pchinjr/praise-cage-com.git
    ```
2. Navigate to the project directory:
    ```sh
    cd praise-cage-com
    ```
3. Install dependencies:
    ```sh
    npm install
    ```

## Usage

To run the project locally:
```sh
npm start
```

## Deployment

Run the local Architect sandbox during development:

```sh
npx arc sandbox
```

Deploy to production with the AWS SSO role profile:

```sh
node scripts/deploy-production.mjs
```

The helper logs in with the AWS CLI profile `AdministratorAccess-837132623653`, exports its short-lived SSO credentials, and runs `npx arc deploy --production` using Architect's `default` profile. Architect 12 does not read this AWS SSO profile directly, so the helper places the exported credentials in a permission-restricted temporary credentials file and removes it when the deploy exits. It does not write credentials to the normal AWS config or credentials files.

To use another configured SSO profile, pass its name:

```sh
node scripts/deploy-production.mjs YOUR_AWS_PROFILE
```

The AWS CLI must be installed and the selected SSO profile must already be configured. The script opens the AWS SSO authorization flow before deploying.

For a non-production deployment using credentials Architect can already resolve, run:

```sh
npx arc deploy
```

## Contributing

To add a new Nicolas Cage movie or TV project:

1. Create a new markdown file in `src/views/projects/` with the movie title as filename (kebab-case)
2. Include frontmatter with `imageUrl` for the movie poster
3. Write a creative programming challenge inspired by the movie's plot
4. Follow the existing format and style of other project files

## About

This project celebrates Nicolas Cage's incredible range as an actor while making programming education more engaging through creative storytelling. Each film becomes a gateway to learning different programming concepts, from basic algorithms to complex system design.
