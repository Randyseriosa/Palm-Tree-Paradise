# Drupal Developer Onboarding Guide - macOS

Welcome to Drupal development! This guide will help you get started with Drupal development using DDEV on macOS.

## Table of Contents
1. [Learning Resources](#learning-resources)
2. [Setting Up Your Development Environment](#setting-up-your-development-environment)
3. [Understanding Drupal Architecture](#understanding-drupal-architecture)
4. [Accessing Your Drupal Site](#accessing-your-drupal-site)
5. [Working with Drush](#working-with-drush)

## Learning Resources

### Official Documentation
- **[Drupal.org Documentation](https://www.drupal.org/docs)** - The official Drupal documentation
- **[Drupal User Guide](https://www.drupal.org/docs/user_guide/en/index.html)** - Comprehensive guide for beginners
- **[Drupal 10 Developer Guide](https://www.drupal.org/docs/develop)** - For developers starting with Drupal

### Key Concepts to Learn
1. **Content Types & Fields** - How Drupal structures content
2. **Views** - Creating dynamic lists of content
3. **Blocks & Regions** - Page layout components
4. **Modules** - Extending Drupal functionality
5. **Themes** - Controlling the presentation layer
6. **Configuration Management** - Managing settings across environments

### Recommended Learning Path
1. Start with the [Drupal User Guide](https://www.drupal.org/docs/user_guide/en/index.html)
2. Explore [Drupal guides on Drupalize.me](https://drupalize.me/guides)
3. Join the [Drupal community on Slack](https://www.drupal.org/slack)
4. Follow [Drupal Planet](https://www.drupal.org/planet) for community insights

## Setting Up Your Development Environment

### Prerequisites

1. **Install Homebrew** (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install Docker Desktop for Mac**:
   - Download from [Docker Desktop](https://www.docker.com/products/docker-desktop/)
   - Install and start Docker Desktop
   - Ensure Docker is running (you'll see the whale icon in your menu bar)

3. **Install DDEV**:
   ```bash
   brew install ddev/ddev/ddev
   ```

4. **Install Git** (if not already installed):
   ```bash
   brew install git
   ```

### Setting Up This Project

1. **Clone the repository**:
   ```bash
   git clone git@github.com:pixelonion/sandbox-resort.git
   cd sandbox-resort
   ```

2. **Configure DDEV**:
   ```bash
   cp .ddev/example.config.yaml .ddev/config.yaml
   ddev config
   ```

3. **Start DDEV**:
   ```bash
   ddev start
   ```
   This will download necessary Docker images and start your containers.

4. **Enter the DDEV container**:
   ```bash
   ddev ssh
   ```

5. **Import the database** (inside DDEV SSH):
   ```bash
   zcat db/initial_db.sql.gz | drush sqlc
   ```

6. **Verify configuration sync**:
   ```bash
   drush cst
   ```
   You should see "No differences" between database and sync directory.

7. **Clear cache**:
   ```bash
   drush cr
   ```

8. **Generate a one-time login link**:
   ```bash
   drush uli
   ```
   Command+click the URL to open it in your browser.

## Understanding Drupal Architecture

### Core Components

1. **Web Server (nginx)** - Handles HTTP requests
2. **PHP** - Processes Drupal code
3. **Database (MariaDB)** - Stores all content and configuration
4. **File System** - Stores uploaded files and generated assets

### Directory Structure

```
sandbox-resort/
├── web/                    # Drupal root (document root)
│   ├── core/              # Drupal core files (don't modify)
│   ├── modules/           # Contributed and custom modules
│   ├── themes/            # Contributed and custom themes
│   ├── sites/             # Site-specific files and settings
│   │   └── default/
│   │       ├── files/     # User uploads (gitignored)
│   │       └── settings.php
│   └── index.php          # Drupal entry point
├── config/sync/           # Configuration files (tracked in git)
├── vendor/                # Composer dependencies
└── composer.json          # Project dependencies
```

### Database Relationship

Drupal uses the database to store:
- **Content**: Articles, pages, users, comments
- **Configuration**: Site settings, content types, views
- **Cache**: Temporary data for performance
- **Session data**: User login information

Key concepts:
- **Entities**: Content is stored as entities (nodes, users, taxonomy terms)
- **Fields**: Data is attached to entities via fields
- **Configuration vs Content**: Configuration is deployable (tracked in git), content lives in the database

### Configuration Management

Drupal 10 uses a file-based configuration system:
1. Changes made in the UI are stored in the database
2. Export configuration to files: `drush cex`
3. Track configuration in git
4. Import configuration on other environments: `drush cim`

## Accessing Your Drupal Site

### URLs

After running `ddev start`, your site is available at:
- **HTTP**: http://sandbox-resort.ddev.site
- **HTTPS**: https://sandbox-resort.ddev.site

### Logging In

1. Generate a one-time login link:
   ```bash
   ddev drush uli
   ```

2. Command+click the generated URL to open in your browser

3. You'll be logged in as the admin user (uid 1)

### Useful DDEV Commands

```bash
# View site URLs and services
ddev describe

# Open site in browser
ddev launch

# View logs
ddev logs

# Stop the environment
ddev stop

# Restart the environment
ddev restart

# SSH into the web container
ddev ssh

# Run Drush commands
ddev drush [command]

# Run Composer commands
ddev composer [command]
```

### Database Access

- **phpMyAdmin**: Run `ddev launch -p` to open phpMyAdmin
- **Direct MySQL access**: `ddev mysql` or `ddev drush sqlc`

### Troubleshooting

1. **Port conflicts**: If DDEV can't start, check for other services using ports 80/443
2. **Docker not running**: Ensure Docker Desktop is running (whale icon in menu bar)
3. **Permission issues**: DDEV handles permissions automatically, but ensure your user owns the project directory

## Working with Drush

### What is Drush?

Drush (Drupal Shell) is a command-line interface for Drupal. It's an essential tool that allows you to:
- Perform administrative tasks quickly
- Automate repetitive operations
- Manage configuration and deployments
- Troubleshoot issues

Think of Drush as your Swiss Army knife for Drupal development!

### Essential Drush Commands

Here are the most important Drush commands you'll use daily:

#### 1. Clear Cache (`cr`)
```bash
ddev drush cr
# or inside DDEV SSH:
drush cr
```
**What it does**: Clears all Drupal caches. Use this when:
- CSS/JS changes aren't showing
- New code isn't being recognized
- Configuration changes need to take effect
- You see the "white screen of death"

#### 2. Update Database (`updb`)
```bash
ddev drush updb
```
**What it does**: Runs database updates after code updates. Essential when:
- Updating Drupal core
- Updating contributed modules
- Deploying code with update hooks

#### 3. Configuration Status (`cst`)
```bash
ddev drush cst
```
**What it does**: Shows differences between active configuration (database) and staged configuration (files). Use to:
- Check what configuration changes are pending
- Verify configuration is in sync before deployment
- Troubleshoot configuration issues

#### 4. Configuration Export (`cex`)
```bash
ddev drush cex
```
**What it does**: Exports active configuration from database to files. Use when:
- You've made configuration changes in the UI
- Before committing configuration to git
- Creating a configuration backup

**Important**: Always review exported files with `git diff` before committing!

#### 5. Configuration Import (`cim`)
```bash
ddev drush cim
```
**What it does**: Imports configuration from files to database. Use when:
- Pulling configuration changes from git
- Deploying configuration to another environment
- Reverting configuration changes

**Warning**: This will overwrite active configuration!

#### 6. User Login (`uli`)
```bash
ddev drush uli
```
**What it does**: Generates a one-time login link for admin access. Use when:
- You need quick admin access
- You've forgotten the admin password
- Testing user permissions

### Drush Command Patterns

#### Running Drush from Outside DDEV
```bash
ddev drush [command]
```

#### Running Drush Inside DDEV
```bash
ddev ssh
drush [command]
```

### Common Drush Workflows

#### Making Configuration Changes
1. Make changes in Drupal UI
2. Export configuration: `drush cex`
3. Review changes: `git diff config/`
4. Commit changes: `git add config/ && git commit`

#### Deploying Configuration
1. Pull latest code: `git pull`
2. Import configuration: `drush cim`
3. Run updates: `drush updb`
4. Clear cache: `drush cr`

#### Troubleshooting with Drush
```bash
# Check Drupal status
drush status

# List all modules
drush pm:list

# Enable a module
drush en module_name

# Disable a module
drush pm:uninstall module_name

# Check watchdog logs
drush watchdog:show
```

### Pro Tips

1. **Use aliases**: Add to your shell profile:
   ```bash
   alias dcr="ddev drush cr"
   alias duli="ddev drush uli"
   ```

2. **Chain commands**: 
   ```bash
   ddev drush updb -y && ddev drush cim -y && ddev drush cr
   ```

3. **Get help**: Every command has built-in help:
   ```bash
   drush help cr
   drush list
   ```

## Next Steps

1. **Practice Drush commands** - Try each command to understand its effect
2. **Explore the Drupal admin interface** at `/admin`
3. **Create content** - Try adding articles and pages
4. **Experiment with configuration** - Practice the export/import workflow
5. **Learn about theming** - Explore the Olivero theme files
6. **Try creating a custom module** - Start with a "Hello World" module

### Helpful Resources

- **DDEV Documentation**: https://ddev.readthedocs.io/
- **Drush Documentation**: https://www.drush.org/latest/
- **Drush Commands Reference**: https://www.drush.org/latest/commands/
- **Drupal API Reference**: https://api.drupal.org/

Remember: Don't hesitate to ask questions in the Drupal Slack channels or Stack Overflow. The Drupal community is known for being helpful and welcoming to newcomers!