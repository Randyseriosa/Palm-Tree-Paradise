# Drupal Developer Onboarding Guide - Windows

Welcome to Drupal development! This guide will help you get started with Drupal development using DDEV on Windows.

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

#### 1. Enable WSL2 (Windows Subsystem for Linux)

WSL2 is required for Docker Desktop and provides better performance for development.

1. Open PowerShell as Administrator and run:
   ```powershell
   wsl --install
   ```

2. Restart your computer when prompted

3. After restart, open PowerShell and set WSL2 as default:
   ```powershell
   wsl --set-default-version 2
   ```

#### 2. Install Docker Desktop

1. Download [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)
2. Run the installer
3. During installation, ensure "Use WSL 2 instead of Hyper-V" is selected
4. Start Docker Desktop after installation
5. Verify Docker is running (you'll see the whale icon in your system tray)

#### 3. Install Git

1. Download [Git for Windows](https://git-scm.com/download/win)
2. Run the installer with default settings
3. Verify installation by opening PowerShell and running:
   ```powershell
   git --version
   ```

#### 4. Install DDEV

1. Download the latest DDEV installer from [DDEV Releases](https://github.com/ddev/ddev/releases)
   - Look for `ddev_windows_installer.vX.X.X.exe`
2. Run the installer
3. Open a new PowerShell window and verify installation:
   ```powershell
   ddev version
   ```

### Setting Up This Project

**Important**: For best performance on Windows, clone your project inside WSL2.

1. **Open WSL2 Terminal**:
   - Open PowerShell or Windows Terminal
   - Type `wsl` and press Enter

2. **Navigate to your home directory**:
   ```bash
   cd ~
   ```

3. **Clone the repository**:
   ```bash
   git clone git@github.com:pixelonion/sandbox-resort.git
   cd sandbox-resort
   ```

4. **Configure DDEV**:
   ```bash
   cp .ddev/example.config.yaml .ddev/config.yaml
   ddev config
   ```

5. **Start DDEV**:
   ```bash
   ddev start
   ```
   This will download necessary Docker images and start your containers.

6. **Enter the DDEV container**:
   ```bash
   ddev ssh
   ```

7. **Import the database** (inside DDEV SSH):
   ```bash
   zcat db/initial_db.sql.gz | drush sqlc
   ```

8. **Verify configuration sync**:
   ```bash
   drush cst
   ```
   You should see "No differences" between database and sync directory.

9. **Clear cache**:
   ```bash
   drush cr
   ```

10. **Generate a one-time login link**:
    ```bash
    drush uli
    ```
    Ctrl+click the URL to open it in your browser.

### Windows-Specific Tips

#### File Location
- Your WSL2 files are located at: `\\wsl$\Ubuntu\home\[your-username]\`
- You can access this path in Windows Explorer
- For best performance, always work within WSL2, not from Windows drives

#### Using VS Code
1. Install [Visual Studio Code](https://code.visualstudio.com/)
2. Install the "Remote - WSL" extension
3. In WSL2 terminal, navigate to your project and run:
   ```bash
   code .
   ```

#### Terminal Options
- **Windows Terminal** (recommended) - Available in Microsoft Store
- **PowerShell** - Built-in, works well with WSL2
- **Git Bash** - Comes with Git for Windows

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

2. Ctrl+click the generated URL to open in your browser

3. You'll be logged in as the admin user (uid 1)

### Useful DDEV Commands

Always run these from within WSL2:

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

#### Windows-Specific Issues

1. **Slow performance**: Ensure your project is cloned within WSL2, not on Windows drives
2. **Docker not starting**: 
   - Ensure virtualization is enabled in BIOS
   - Check that WSL2 is properly installed
   - Restart Docker Desktop
3. **Port conflicts**: Windows may have IIS or other services on ports 80/443
   - Stop IIS: `iisreset /stop` in Administrator PowerShell
4. **Line ending issues**: Configure Git to handle line endings:
   ```bash
   git config --global core.autocrlf input
   ```

#### General Issues

1. **DDEV won't start**: Check Docker Desktop is running
2. **Permission errors**: WSL2 handles Linux permissions differently than Windows
3. **Can't access site**: Check Windows Defender/firewall isn't blocking

## Working with Drush

### What is Drush?

Drush (Drupal Shell) is a command-line interface for Drupal. It's an essential tool that allows you to:
- Perform administrative tasks quickly
- Automate repetitive operations
- Manage configuration and deployments
- Troubleshoot issues

Think of Drush as your Swiss Army knife for Drupal development!

### Essential Drush Commands

**Important**: Always run these commands from within WSL2, not from Windows PowerShell or Command Prompt.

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

#### Running Drush from Outside DDEV (in WSL2)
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

### Windows-Specific Tips for Drush

1. **Always use WSL2**: Run all Drush commands from within WSL2 terminal
2. **File paths**: Use Linux-style paths (`/home/user/`) not Windows paths (`C:\Users\`)
3. **VS Code integration**: The terminal in VS Code (with WSL extension) works perfectly for Drush commands

### Pro Tips

1. **Use aliases in WSL2**: Add to your `~/.bashrc`:
   ```bash
   alias dcr="ddev drush cr"
   alias duli="ddev drush uli"
   ```
   Then run `source ~/.bashrc` to activate.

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
- **WSL2 Documentation**: https://docs.microsoft.com/en-us/windows/wsl/

Remember: Don't hesitate to ask questions in the Drupal Slack channels or Stack Overflow. The Drupal community is known for being helpful and welcoming to newcomers!