# creative-skills Specification

## Purpose

Help agents discover and install only the workflows they need, carry an editable campaign between harnesses and respect human decisions about sharing and spending.

## Requirements

### Requirement: Explicit installation and discovery

The public skill set SHALL preserve the existing four skills, provide discoverable specialist guidance and install only requested integrations. It MUST describe required CLI and runtime capabilities and preserve user configuration.

#### Scenario: Existing installation

- **WHEN** a user upgrades the base tool or selects one optional skill
- **THEN** existing unrelated skills and harness settings are unchanged and supported commands are discoverable

#### Scenario: Missing runtime

- **WHEN** an agent requests an unavailable operation
- **THEN** instructions identify the capability check, opt-in setup and safe alternatives without inventing a command

### Requirement: Creative direction

Skills SHALL teach reference preservation, storyboarding, composition, typography, motion, audio, localization, variant selection and review through a product launch, software demonstration and multilingual advertising campaign.

#### Scenario: A local revision

- **WHEN** the user changes a poster title, music level and logo size
- **THEN** the workflow reuses approved assets, checks the changed outputs and returns editable source without a new generation

#### Scenario: Creative handoff

- **WHEN** a second supported harness continues a campaign
- **THEN** it can recover the same approved product, brand revision, review evidence, receipts and pending decisions

### Requirement: Explicit spend and review

Instructions MUST distinguish offline checks from uploads, generation and paid inspection. They SHALL require permission, a quote and a cap for new spend and teach idempotent recovery and review before delivery.

#### Scenario: No budget

- **WHEN** an agent has local media but no authorization to spend or upload
- **THEN** it completes supported local work and returns a bounded proposal for any remote work without executing it

#### Scenario: Failed check

- **WHEN** a label appears distorted or narration overruns the scene
- **THEN** the workflow supplies evidence, flags uncertain judgments and stops before unauthorized repair
