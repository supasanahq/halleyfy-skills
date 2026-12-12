# Design

## Context

The public catalog contains halleyfy, halleyfy-image, halleyfy-video and halleyfy-audio. Users select tools in their own harness. A downstream installer consumes this repository at a pinned revision.

## Goals / Non-Goals

Teach reliable creative decisions with progressive disclosure, cross-harness handoff and explicit costs. Keep runtime implementation and payment authority outside the skill repository.

## Decisions

Keep the overview concise. Route to image, video, audio, design, motion, Prism and review disciplines by task. Provide specialist workflows for brand identity, product photography, commercial direction, UGC, storyboarding, social campaigns and localization. Link examples to shared references to prevent contradictory setup, consent and retry rules.

Use capability discovery before invoking versioned features. Prefer local transformations where they fulfill the request. Quote only eligible remote work and stop at upload, approval or budget boundaries. Return editable source, checks, remaining issues and receipts. Validate using clean homes, recorded command traces and actual supported harnesses.

## Risks / Trade-offs

- Overlapping skills → test intent selection and keep specialist references on demand.
- Stale commands → validate against the supported CLI revision and document the compatibility matrix.
- Accidental disclosure → sanitize examples and require permission before network use.

## Migration Plan

Keep the four entry points stable. Publish opt-in additions only after validating their runtime support and manifests. Record the compatible skill revision and prior rollback pin. Preserve user-owned integrations on uninstall or downgrade.
