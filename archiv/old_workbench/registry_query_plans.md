# Registry Query Plans — EXPLAIN ANALYZE Snapshots

> **TKT-103 DoD evidence** — Generated: 2026-03-02 12:52 UTC
> Dataset: 200 artifacts (mixed types/tags, localhost test DB, PostgreSQL 16)
> Indexes: `backend/alembic/versions/20260302_0004_registry_query_hardening.py`

Re-generate: `python backend/scripts/explain_registry_queries.py`

---

### Registry — no filter

```sql
SELECT a.id, a.artifact_type, a.status, a.approval_status,
               a.document_rank, a.document_order,
               n.title, n.type AS node_type
        FROM artifacts a
        JOIN nodes n ON n.id = a.node_id
        WHERE a.tenant_id = 1
          AND a.graph_id = 1
          AND a.deleted_at IS NULL
ORDER BY a.document_rank, a.document_order
```

```
Sort  (cost=16.53..16.54 rows=1 width=1120) (actual time=0.452..0.460 rows=200 loops=1)
  Sort Key: a.document_rank, a.document_order
  Sort Method: quicksort  Memory: 41kB
  Buffers: shared hit=407
  ->  Nested Loop  (cost=0.29..16.52 rows=1 width=1120) (actual time=0.032..0.348 rows=200 loops=1)
        Buffers: shared hit=404
        ->  Index Scan using ix_artifacts_tenant_graph on artifacts a  (cost=0.14..8.16 rows=1 width=390) (actual time=0.021..0.062 rows=200 loops=1)
              Index Cond: ((tenant_id = 1) AND (graph_id = 1))
              Buffers: shared hit=4
        ->  Index Scan using nodes_pkey on nodes n  (cost=0.14..8.16 rows=1 width=738) (actual time=0.001..0.001 rows=1 loops=200)
              Index Cond: (id = a.node_id)
              Buffers: shared hit=400
Planning:
  Buffers: shared hit=313
Planning Time: 0.851 ms
Execution Time: 0.516 ms
```

### Registry — artifact_type = 'doc'

```sql
SELECT a.id, a.artifact_type, a.status, a.approval_status,
               a.document_rank, a.document_order,
               n.title, n.type AS node_type
        FROM artifacts a
        JOIN nodes n ON n.id = a.node_id
        WHERE a.tenant_id = 1
          AND a.graph_id = 1
          AND a.deleted_at IS NULL
  AND a.artifact_type = 'doc'
ORDER BY a.document_rank, a.document_order
```

```
Sort  (cost=16.54..16.54 rows=1 width=1120) (actual time=0.124..0.126 rows=50 loops=1)
  Sort Key: a.document_rank, a.document_order
  Sort Method: quicksort  Memory: 29kB
  Buffers: shared hit=104
  ->  Nested Loop  (cost=0.29..16.53 rows=1 width=1120) (actual time=0.026..0.101 rows=50 loops=1)
        Buffers: shared hit=104
        ->  Index Scan using ix_artifacts_artifact_type on artifacts a  (cost=0.14..8.17 rows=1 width=390) (actual time=0.020..0.035 rows=50 loops=1)
              Index Cond: ((artifact_type)::text = 'doc'::text)
              Filter: ((deleted_at IS NULL) AND (tenant_id = 1) AND (graph_id = 1))
              Buffers: shared hit=4
        ->  Index Scan using nodes_pkey on nodes n  (cost=0.14..8.16 rows=1 width=738) (actual time=0.001..0.001 rows=1 loops=50)
              Index Cond: (id = a.node_id)
              Buffers: shared hit=100
Planning Time: 0.119 ms
Execution Time: 0.145 ms
```

### Registry — status = 'draft'

```sql
SELECT a.id, a.artifact_type, a.status, a.approval_status,
               a.document_rank, a.document_order,
               n.title, n.type AS node_type
        FROM artifacts a
        JOIN nodes n ON n.id = a.node_id
        WHERE a.tenant_id = 1
          AND a.graph_id = 1
          AND a.deleted_at IS NULL
  AND a.status = 'draft'
ORDER BY a.document_rank, a.document_order
```

```
Sort  (cost=16.54..16.54 rows=1 width=1120) (actual time=0.141..0.144 rows=67 loops=1)
  Sort Key: a.document_rank, a.document_order
  Sort Method: quicksort  Memory: 30kB
  Buffers: shared hit=138
  ->  Nested Loop  (cost=0.29..16.53 rows=1 width=1120) (actual time=0.021..0.117 rows=67 loops=1)
        Buffers: shared hit=138
        ->  Index Scan using ix_artifacts_status on artifacts a  (cost=0.14..8.17 rows=1 width=390) (actual time=0.018..0.036 rows=67 loops=1)
              Index Cond: ((status)::text = 'draft'::text)
              Filter: ((deleted_at IS NULL) AND (tenant_id = 1) AND (graph_id = 1))
              Buffers: shared hit=4
        ->  Index Scan using nodes_pkey on nodes n  (cost=0.14..8.16 rows=1 width=738) (actual time=0.001..0.001 rows=1 loops=67)
              Index Cond: (id = a.node_id)
              Buffers: shared hit=134
Planning Time: 0.101 ms
Execution Time: 0.161 ms
```

### Registry — approval_status = 'approved'

```sql
SELECT a.id, a.artifact_type, a.status, a.approval_status,
               a.document_rank, a.document_order,
               n.title, n.type AS node_type
        FROM artifacts a
        JOIN nodes n ON n.id = a.node_id
        WHERE a.tenant_id = 1
          AND a.graph_id = 1
          AND a.deleted_at IS NULL
  AND a.approval_status = 'approved'
ORDER BY a.document_rank, a.document_order
```

```
Sort  (cost=16.54..16.54 rows=1 width=1120) (actual time=0.138..0.141 rows=67 loops=1)
  Sort Key: a.document_rank, a.document_order
  Sort Method: quicksort  Memory: 30kB
  Buffers: shared hit=138
  ->  Nested Loop  (cost=0.29..16.53 rows=1 width=1120) (actual time=0.019..0.115 rows=67 loops=1)
        Buffers: shared hit=138
        ->  Index Scan using ix_artifacts_approval_status on artifacts a  (cost=0.14..8.17 rows=1 width=390) (actual time=0.015..0.034 rows=67 loops=1)
              Index Cond: ((approval_status)::text = 'approved'::text)
              Filter: ((deleted_at IS NULL) AND (tenant_id = 1) AND (graph_id = 1))
              Buffers: shared hit=4
        ->  Index Scan using nodes_pkey on nodes n  (cost=0.14..8.16 rows=1 width=738) (actual time=0.001..0.001 rows=1 loops=67)
              Index Cond: (id = a.node_id)
              Buffers: shared hit=134
Planning Time: 0.100 ms
Execution Time: 0.157 ms
```

### Registry — tag OR filter (gdpr, sox)

```sql
SELECT DISTINCT a.id, a.artifact_type, a.status, a.approval_status,
       a.document_rank, a.document_order, n.title
FROM artifacts a
JOIN nodes n ON n.id = a.node_id
JOIN artifact_tags t ON t.artifact_id = a.id
WHERE a.tenant_id = 1
  AND a.graph_id = 1
  AND a.deleted_at IS NULL
  AND t.tag IN ('gdpr','sox')
ORDER BY a.document_rank, a.document_order
```

```
Unique  (cost=26.05..26.07 rows=1 width=902) (actual time=0.878..0.888 rows=27 loops=1)
  Buffers: shared hit=674
  ->  Sort  (cost=26.05..26.06 rows=1 width=902) (actual time=0.875..0.877 rows=27 loops=1)
        Sort Key: a.document_rank, a.document_order, a.id, a.artifact_type, a.status, a.approval_status, n.title
        Sort Method: quicksort  Memory: 27kB
        Buffers: shared hit=674
        ->  Nested Loop  (cost=4.45..26.04 rows=1 width=902) (actual time=0.040..0.812 rows=27 loops=1)
              Buffers: shared hit=671
              ->  Nested Loop  (cost=0.29..16.52 rows=1 width=902) (actual time=0.020..0.342 rows=200 loops=1)
                    Buffers: shared hit=404
                    ->  Index Scan using ix_artifacts_tenant_graph on artifacts a  (cost=0.14..8.16 rows=1 width=390) (actual time=0.012..0.063 rows=200 loops=1)
                          Index Cond: ((tenant_id = 1) AND (graph_id = 1))
                          Buffers: shared hit=4
                    ->  Index Scan using nodes_pkey on nodes n  (cost=0.14..8.16 rows=1 width=520) (actual time=0.001..0.001 rows=1 loops=200)
                          Index Cond: (id = a.node_id)
                          Buffers: shared hit=400
              ->  Bitmap Heap Scan on artifact_tags t  (cost=4.16..9.51 rows=1 width=4) (actual time=0.001..0.001 rows=0 loops=200)
                    Recheck Cond: (artifact_id = a.id)
                    Filter: ((tag)::text = ANY ('{gdpr,sox}'::text[]))
                    Rows Removed by Filter: 0
                    Heap Blocks: exact=67
                    Buffers: shared hit=267
                    ->  Bitmap Index Scan on ix_artifact_tags_artifact_id  (cost=0.00..4.16 rows=2 width=0) (actual time=0.001..0.001 rows=0 loops=200)
                          Index Cond: (artifact_id = a.id)
                          Buffers: shared hit=200
Planning:
  Buffers: shared hit=153
Planning Time: 0.619 ms
Execution Time: 0.925 ms
```

### Registry — full-text (ILIKE 'Explain')

```sql
SELECT a.id, a.artifact_type, a.status, a.approval_status,
               a.document_rank, a.document_order,
               n.title, n.type AS node_type
        FROM artifacts a
        JOIN nodes n ON n.id = a.node_id
        WHERE a.tenant_id = 1
          AND a.graph_id = 1
          AND a.deleted_at IS NULL
  AND n.title ILIKE '%Explain%'
ORDER BY a.document_rank, a.document_order
```

```
Sort  (cost=19.19..19.19 rows=1 width=1120) (actual time=15.721..15.730 rows=200 loops=1)
  Sort Key: a.document_rank, a.document_order
  Sort Method: quicksort  Memory: 41kB
  Buffers: shared hit=394
  ->  Nested Loop  (cost=0.14..19.18 rows=1 width=1120) (actual time=0.070..15.609 rows=200 loops=1)
        Join Filter: (n.id = a.node_id)
        Rows Removed by Join Filter: 19900
        Buffers: shared hit=394
        ->  Index Scan using ix_artifacts_tenant_graph on artifacts a  (cost=0.14..8.16 rows=1 width=390) (actual time=0.011..0.080 rows=200 loops=1)
              Index Cond: ((tenant_id = 1) AND (graph_id = 1))
              Buffers: shared hit=4
        ->  Seq Scan on nodes n  (cost=0.00..11.00 rows=1 width=738) (actual time=0.002..0.071 rows=100 loops=200)
              Filter: ((title)::text ~~* '%Explain%'::text)
              Buffers: shared hit=390
Planning Time: 0.130 ms
Execution Time: 15.756 ms
```
