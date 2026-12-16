"""Fixtures for the server tests.

The CI job starts a real postgres service and points DATABASE_URL at it, and
importing ``app`` builds the schema (server.models.init_db calls create_all),
so these fixtures only hand back the app, a client and an app context.
"""

import secrets

import pytest


@pytest.fixture(scope="session")
def flask_app():
    import app as application

    application.app.config.update(TESTING=True)
    return application.app


@pytest.fixture()
def client(flask_app):
    """A test client whose session already carries a CSRF token.

    The guard refuses every unsafe request without one, so a test that wants
    to reach a view needs the token in the session and in a header. It is
    exposed as ``client.csrf``.
    """
    from server import csrf

    test_client = flask_app.test_client()
    token = secrets.token_urlsafe(32)
    with test_client.session_transaction() as sess:
        sess[csrf.SESSION_KEY] = token
    test_client.csrf = token
    return test_client


@pytest.fixture()
def ctx(flask_app):
    """An app context, for tests that talk to the database directly."""
    with flask_app.app_context():
        yield
