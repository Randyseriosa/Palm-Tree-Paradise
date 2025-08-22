# Sandbox Resort

A Drupal 10.5 sandbox environment for experimentation and learning.

## Overview

This project provides a pre-configured Drupal installation for:
- Learning Drupal development
- Testing features and configurations
- Experimenting with modules and themes

**Note**: This is not a production scaffold. Use official development guides for client projects.

## New to Drupal?

Check out our **[Developer Onboarding Guide](doc/Onboarding.md)** for comprehensive setup instructions and Drupal fundamentals.

## Quick Start

### Prerequisites
- Docker Desktop
- DDEV ([installation guide](https://ddev.readthedocs.io/en/stable/))
- Git

### Setup

1. **Clone and configure**
   ```bash
   git clone git@github.com:pixelonion/sandbox-resort.git
   cd sandbox-resort
   cp .ddev/example.config.yaml .ddev/config.yaml
   ddev start
   ```

2. **Import database**
   ```bash
   ddev ssh
   zcat db/initial_db.sql.gz | drush sqlc
   drush cst  # Verify config sync
   drush cr   # Clear cache
   ```

3. **Access site**
   ```bash
   drush uli  # Generate login link
   ```

## Key Commands

| Command | Description |
|---------|-------------|
| `ddev start` | Start environment |
| `ddev stop` | Stop environment |
| `ddev ssh` | Enter container |
| `ddev drush cr` | Clear cache |
| `ddev drush cex` | Export config |
| `ddev drush cim` | Import config |

## Project Structure

```
sandbox-resort/
├── doc/           # Documentation
├── web/           # Drupal root
├── config/sync/   # Configuration
├── db/            # Database dumps
└── .ddev/         # DDEV config
```

## Resources

- [DDEV Documentation](https://ddev.readthedocs.io/)
- [Drupal.org](https://www.drupal.org/)
- [Drush Commands](https://www.drush.org/)
