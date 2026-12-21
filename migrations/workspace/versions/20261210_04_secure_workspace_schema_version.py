"""Restrict the workspace migration version table to backend access."""

from alembic import op

revision = "20261210_04"
down_revision = "20261030_03"
branch_labels = None
depends_on = None


def upgrade():
    if op.get_bind().dialect.name != "postgresql":
        return

    op.execute("ALTER TABLE workspace_schema_version ENABLE ROW LEVEL SECURITY")
    op.execute("REVOKE ALL PRIVILEGES ON TABLE workspace_schema_version FROM PUBLIC")
    for role in ("anon", "authenticated"):
        op.execute(f"""
            DO $$ BEGIN
                IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '{role}') THEN
                    REVOKE ALL PRIVILEGES ON TABLE workspace_schema_version FROM {role};
                END IF;
            END $$
        """)


def downgrade():
    # The version table still tracks migrations after a downgrade and must stay private.
    pass
