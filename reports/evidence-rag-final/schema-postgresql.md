# Esquema final de PostgreSQL (BD principal)

Generado: 2026-12-02T02:39:27.373Z · 32 tablas · 4 vistas · 18 migraciones

## Migraciones aplicadas

- `001_extensions.sql`
- `002_core_schema.sql`
- `003_product_embeddings_vector.sql`
- `004_evidence_layer.sql`
- `005_security_rls.sql`
- `006_embedding_model_default.sql`
- `007_unaccent_search.sql`
- `008_ingredients.sql`
- `009_evidence_model_v2.sql`
- `010_evidence_views_and_rls.sql`
- `011_usage_instruction_general.sql`
- `012_vitamin_b_codes.sql`
- `013_beta_fuel_product_types.sql`
- `014_evidence_rag.sql`
- `015_hydro_berry_sodium.sql`
- `016_recommendation_slots.sql`
- `017_claim_comparator_context.sql`
- `018_beta_fuel_80_per_serving.sql`

## Vistas

- `v_claim_timing_support`
- `v_product_evidence_derived`
- `v_retrievable_claims`
- `v_retrievable_evidence_chunks`

## Tablas

### `evidence_chunks`

| Columna | Tipo | Nulo |
|---|---|---|
| chunk_id | integer | no |
| source_id | integer | no |
| chunk_key | character varying | no |
| chunk_index | integer | no |
| section | text | no |
| heading | text | sí |
| page | character varying | sí |
| paragraph | character varying | sí |
| content | text | no |
| content_kind | text | no |
| content_hash | character | no |
| token_count | integer | sí |
| embedding | USER-DEFINED | sí |
| embedding_model | character varying | sí |
| embedded_content_hash | character | sí |
| embedded_at | timestamp with time zone | sí |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |

### `evidence_claim_chunks`

| Columna | Tipo | Nulo |
|---|---|---|
| claim_id | integer | no |
| chunk_id | integer | no |

### `evidence_claims`

| Columna | Tipo | Nulo |
|---|---|---|
| claim_id | integer | no |
| source_id | integer | no |
| claim_key | character varying | no |
| claim_type | text | no |
| ingredient_id | integer | sí |
| ingredient_name_raw | text | sí |
| formulation_id | integer | sí |
| product_specific | boolean | no |
| product_id | integer | sí |
| population | text | sí |
| sample_size | integer | sí |
| sex | text | sí |
| training_status | text | sí |
| sport | text | sí |
| exercise_context | text | sí |
| exercise_duration | text | sí |
| exercise_duration_min_minutes | integer | sí |
| exercise_duration_max_minutes | integer | sí |
| dose_text | text | sí |
| dose_value | numeric | sí |
| dose_value_max | numeric | sí |
| dose_unit | text | sí |
| dose_relative | text | sí |
| frequency | text | sí |
| duration_protocol | text | sí |
| timing_context | ARRAY | no |
| timing_details | text | sí |
| timing_evidence_strength | text | no |
| conditions | jsonb | no |
| outcome | text | sí |
| effect_direction | text | no |
| effect_size | text | sí |
| effect_size_value | numeric | sí |
| effect_size_metric | text | sí |
| statistical_significance | text | no |
| result_summary | text | no |
| practical_interpretation | text | sí |
| limitations | text | sí |
| evidence_strength | text | sí |
| conflict_of_interest_notes | text | sí |
| review_status | text | no |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |
| comparator | text | sí |
| outcome_domain | text | sí |

### `evidence_ingest_runs`

| Columna | Tipo | Nulo |
|---|---|---|
| run_id | integer | no |
| file_path | text | no |
| file_sha256 | character | no |
| source_key | character varying | sí |
| mode | text | no |
| status | text | no |
| started_at | timestamp with time zone | no |
| finished_at | timestamp with time zone | sí |
| summary | jsonb | no |
| errors | jsonb | no |

### `evidence_sources`

| Columna | Tipo | Nulo |
|---|---|---|
| source_id | integer | no |
| source_key | character varying | no |
| source_type | text | no |
| source_category | text | sí |
| title | text | no |
| authors | ARRAY | no |
| organization | text | sí |
| journal | text | sí |
| year | smallint | sí |
| publication_date | date | sí |
| accessed_date | date | sí |
| doi | character varying | sí |
| pmid | character varying | sí |
| url | text | sí |
| open_access | boolean | sí |
| license | character varying | sí |
| peer_reviewed | boolean | sí |
| evidence_level | text | sí |
| evidence_level_rationale | text | sí |
| funding | text | sí |
| industry_funded | boolean | sí |
| conflict_of_interest | text | sí |
| review_status | text | no |
| reviewed_by | character varying | sí |
| reviewed_at | timestamp with time zone | sí |
| notes | text | sí |
| language | character | sí |
| manifest_sha256 | character | sí |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |

### `flavors`

| Columna | Tipo | Nulo |
|---|---|---|
| flavor_id | integer | no |
| name | character varying | no |

### `formulation_ingredients`

| Columna | Tipo | Nulo |
|---|---|---|
| formulation_id | integer | no |
| ingredient_id | integer | no |
| ratio_part | numeric | sí |

### `formulations`

| Columna | Tipo | Nulo |
|---|---|---|
| formulation_id | integer | no |
| code | character varying | no |
| display_name | character varying | no |
| description | text | sí |
| created_at | timestamp with time zone | no |

### `functional_role_nutrients`

| Columna | Tipo | Nulo |
|---|---|---|
| role | text | no |
| nutrient | text | no |
| timings | ARRAY | no |
| classification_version | text | no |
| rationale | text | no |

### `ingredient_mapping_review`

| Columna | Tipo | Nulo |
|---|---|---|
| review_id | integer | no |
| product_id | integer | no |
| origin | text | no |
| raw_text | text | no |
| suggested_code | character varying | sí |
| reason | text | no |
| status | text | no |
| resolved_by | character varying | sí |
| resolved_at | timestamp with time zone | sí |
| created_at | timestamp with time zone | no |

### `ingredients`

| Columna | Tipo | Nulo |
|---|---|---|
| ingredient_id | integer | no |
| code | character varying | no |
| display_name | character varying | no |
| aliases | ARRAY | no |
| description | text | sí |
| category | text | no |
| is_active | boolean | no |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |

### `notification_preferences`

| Columna | Tipo | Nulo |
|---|---|---|
| user_id | integer | no |
| consumption_reminders | boolean | sí |
| training_alerts | boolean | sí |
| preferred_time | time without time zone | sí |
| updated_at | timestamp with time zone | no |

### `product_attributes`

| Columna | Tipo | Nulo |
|---|---|---|
| attribute_id | integer | no |
| name | text | sí |
| description | text | sí |

### `product_attributes_mapping`

| Columna | Tipo | Nulo |
|---|---|---|
| product_id | integer | no |
| attribute_id | integer | no |

### `product_categories`

| Columna | Tipo | Nulo |
|---|---|---|
| category_id | integer | no |
| name | text | sí |
| description | text | sí |
| usage_context | text | sí |

### `product_embeddings`

| Columna | Tipo | Nulo |
|---|---|---|
| embedding_id | integer | no |
| product_id | integer | no |
| embedding | USER-DEFINED | no |
| embedding_model | character varying | sí |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |

### `product_evidence`

| Columna | Tipo | Nulo |
|---|---|---|
| product_evidence_id | integer | no |
| product_id | integer | no |
| source_id | integer | no |
| claim_id | integer | sí |
| relation_type | text | no |
| ingredient_id | integer | sí |
| formulation_id | integer | sí |
| category_id | integer | sí |
| relevance | numeric | sí |
| rationale | text | no |
| notes | text | sí |
| created_at | timestamp with time zone | no |

### `product_flavors`

| Columna | Tipo | Nulo |
|---|---|---|
| product_id | integer | no |
| flavor_id | integer | no |

### `product_formulations`

| Columna | Tipo | Nulo |
|---|---|---|
| product_id | integer | no |
| formulation_id | integer | no |
| data_source | text | no |
| notes | text | sí |
| created_at | timestamp with time zone | no |

### `product_ingredients`

| Columna | Tipo | Nulo |
|---|---|---|
| product_id | integer | no |
| ingredient_id | integer | no |
| amount | numeric | sí |
| unit | text | sí |
| basis | text | no |
| serving_description | character varying | sí |
| form | character varying | sí |
| notes | text | sí |
| data_source | text | no |
| source_id | integer | sí |
| review_status | text | no |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |

### `product_nutrition`

| Columna | Tipo | Nulo |
|---|---|---|
| nutrition_id | integer | no |
| product_id | integer | sí |
| serving_size | character varying | sí |
| energy_kcal | numeric | sí |
| protein_g | numeric | sí |
| carbs_g | numeric | sí |
| sugars_g | numeric | sí |
| sodium_mg | numeric | sí |
| potassium_mg | numeric | no |
| magnesium_mg | numeric | no |
| caffeine_mg | numeric | sí |
| other_components | text | no |

### `product_type_functional_roles`

| Columna | Tipo | Nulo |
|---|---|---|
| type_id | integer | no |
| roles | ARRAY | no |
| nutrients | ARRAY | no |
| classification_version | text | no |
| rationale | text | no |
| reviewed_by | text | sí |
| reviewed_at | timestamp with time zone | sí |
| created_at | timestamp with time zone | no |

### `product_types`

| Columna | Tipo | Nulo |
|---|---|---|
| type_id | integer | no |
| category_id | integer | sí |
| name | character varying | no |
| description | text | sí |

### `products`

| Columna | Tipo | Nulo |
|---|---|---|
| product_id | integer | no |
| type_id | integer | sí |
| name | character varying | no |
| description | text | sí |
| image_url | character varying | sí |
| usage_recommendation | text | sí |
| is_active | boolean | sí |

### `recommendation_alternatives`

| Columna | Tipo | Nulo |
|---|---|---|
| recommendation_alternative_id | integer | no |
| recommendation_id | integer | no |
| product_id | integer | no |
| rank | smallint | no |
| cadence_status | text | sí |
| usage_plan | jsonb | sí |
| reason | text | no |
| created_at | timestamp with time zone | no |

### `recommendation_evidence`

| Columna | Tipo | Nulo |
|---|---|---|
| recommendation_evidence_id | integer | no |
| recommendation_id | integer | no |
| source_id | integer | no |
| claim_id | integer | sí |
| chunk_id | integer | sí |
| relation_type | text | no |
| role | text | no |
| similarity | numeric | sí |
| score | numeric | sí |
| rank | smallint | sí |
| created_at | timestamp with time zone | no |

### `recommendations`

| Columna | Tipo | Nulo |
|---|---|---|
| recommendation_id | integer | no |
| user_id | integer | no |
| session_id | integer | sí |
| product_id | integer | no |
| recommended_at | timestamp with time zone | no |
| feedback | text | sí |
| feedback_notes | text | sí |
| consumption_timing | text | sí |
| consumption_instructions | text | sí |
| recommended_quantity | character varying | sí |
| timing_minutes | integer | sí |
| evidence_mode | text | no |
| cadence_status | text | sí |
| evidence_note | text | sí |
| functional_role | text | sí |
| also_covers | ARRAY | no |
| target | jsonb | sí |
| usage_plan | jsonb | sí |

### `schema_migrations`

| Columna | Tipo | Nulo |
|---|---|---|
| version | character varying | no |
| name | text | no |
| checksum | character | no |
| applied_at | timestamp with time zone | no |

### `training_sessions`

| Columna | Tipo | Nulo |
|---|---|---|
| session_id | integer | no |
| user_id | integer | no |
| session_date | date | no |
| start_time | time without time zone | sí |
| duration_min | integer | no |
| intensity | text | sí |
| type | text | sí |
| weather | text | sí |
| sport_type | text | sí |
| notes | text | sí |
| recommendation_status | text | sí |
| recommendation_note | text | sí |

### `user_product_feedback`

| Columna | Tipo | Nulo |
|---|---|---|
| feedback_id | integer | no |
| user_id | integer | no |
| product_id | integer | no |
| feedback | text | no |
| notes | text | sí |
| created_at | timestamp with time zone | no |
| updated_at | timestamp with time zone | sí |

### `user_profiles`

| Columna | Tipo | Nulo |
|---|---|---|
| profile_id | integer | no |
| user_id | integer | no |
| age | integer | sí |
| weight | numeric | sí |
| height | numeric | sí |
| gender | text | sí |
| activity_level | text | sí |
| training_frequency | text | sí |
| primary_goal | text | sí |
| sweat_level | text | sí |
| caffeine_tolerance | text | sí |
| dietary_restrictions | text | sí |

### `users`

| Columna | Tipo | Nulo |
|---|---|---|
| user_id | integer | no |
| username | character varying | no |
| email | character varying | no |
| password | character varying | no |
| created_at | timestamp with time zone | no |
