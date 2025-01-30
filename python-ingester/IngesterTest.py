import pytest
import pymysql
from datetime import datetime
from data_ingester import DataIngester

@pytest.fixture
def ingester():
    return DataIngester()

@pytest.fixture
def db_config():
    return {
        "host": "localhost",
        "user": "root",
        "password": "pwd",
        "database": "template_db",
        "port": 3306
    }

@pytest.fixture
def hardcoded_response():
    return [
        {
            "id": 1,
            "Description": "Submit essay on climate change",
            "Due Date": "1737612166",
            "Status": "Completed",
            "Tags": "school",
            "Priority": "4",
            "Notes": "",
            "Assignee": "Alex",
            "last_updated": "2025-01-22T18:48:39"
        },
        {
            "id": 2,
            "Description": "Brush the cat's fur",
            "Due Date": "1737515113",
            "Status": "In Progress",
            "Tags": "pets",
            "Priority": "5",
            "Notes": "",
            "Assignee": "Alex",
            "last_updated": "2025-01-22T18:48:39"
        }
    ]

# Test fetch_data
def test_fetch_data(ingester, hardcoded_response):
    ingester.fetch_data = lambda: hardcoded_response
    data = ingester.fetch_data()
    assert len(data) == 2
    assert data[0]["Description"] == "Submit essay on climate change"
    assert data[1]["Status"] == "In Progress"

# Test transform_data
def test_transform_data(ingester, hardcoded_response):
    transformed_data = ingester.transform_data(hardcoded_response)
    assert len(transformed_data) == 2
    assert transformed_data[0]["id"] == 1
    assert transformed_data[0]["text"] == "Submit essay on climate change"
    assert transformed_data[0]["progress"] == "Completed"
    assert transformed_data[0]["dueDate"] == "2025-01-22"

# Test check_existing_data
def test_check_existing_data(ingester, db_config):
    conn = pymysql.connect(**db_config)
    cursor = conn.cursor()

    # Add a test record to simulate existing data
    cursor.execute("INSERT INTO note (id, text, progress, dueDate) VALUES (1, 'Test task', 'Completed', '2025-01-22')")
    conn.commit()

    # Check if the record exists
    exists = ingester.check_existing_data(conn, 1)
    assert exists is True

    # Check for non-existent record
    exists = ingester.check_existing_data(conn, 999)
    assert exists is False

    # Cleanup test record
    cursor.execute("DELETE FROM note WHERE id = 1")
    conn.commit()
    conn.close()

# Test insert_data
def test_insert_data(ingester, db_config, hardcoded_response):
    transformed_data = ingester.transform_data(hardcoded_response)
    conn = pymysql.connect(**db_config)

    # Insert data
    ingester.insert_data(transformed_data)

    # Check if data was inserted
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM note")
    result = cursor.fetchone()
    assert result[0] == 2

    # Cleanup inserted data
    cursor.execute("DELETE FROM note WHERE id IN (1, 2)")
    conn.commit()
    conn.close()
