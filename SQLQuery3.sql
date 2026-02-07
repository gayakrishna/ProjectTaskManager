-- CREATE DATABASE
USE master;
GO

IF DB_ID('ProjectTaskDB') IS NOT NULL
BEGIN
    DROP DATABASE ProjectTaskDB;
    PRINT 'Old database removed';
END
GO

CREATE DATABASE ProjectTaskDB;
PRINT 'Database created';
GO

USE ProjectTaskDB;
GO

-- CREATE PROJECTS TABLE
CREATE TABLE Projects (
    ProjectId INT IDENTITY(1,1) PRIMARY KEY,
    ProjectName NVARCHAR(150) NOT NULL,
    ClientName NVARCHAR(150) NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    IsActive BIT DEFAULT 1,
    CreatedOn DATETIME DEFAULT GETDATE()
);
GO

-- CREATE TASKS TABLE
CREATE TABLE Tasks (
    TaskId INT IDENTITY(1,1) PRIMARY KEY,
    ProjectId INT NOT NULL,
    Title NVARCHAR(200) NOT NULL,
    Description NVARCHAR(MAX),
    AssignedTo NVARCHAR(100) NOT NULL,
    Status NVARCHAR(30) DEFAULT 'New',
    DueDate DATE NOT NULL,
    CreatedOn DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (ProjectId) REFERENCES Projects(ProjectId) ON DELETE CASCADE
);
GO

-- INSERT SAMPLE DATA
INSERT INTO Projects (ProjectName, ClientName, StartDate, EndDate, IsActive)
VALUES 
('Website Project', 'ABC Company', '2024-01-01', '2024-06-30', 1),
('Mobile App', 'XYZ Tech', '2024-02-01', '2024-08-31', 1);

INSERT INTO Tasks (ProjectId, Title, Description, AssignedTo, Status, DueDate)
VALUES 
(1, 'Design Homepage', 'Create homepage design', 'John Doe', 'InProgress', '2024-02-15'),
(1, 'Contact Form', 'Implement contact form', 'Jane Smith', 'New', '2024-03-01'),
(2, 'API Development', 'Develop REST APIs', 'Bob Wilson', 'Completed', '2024-02-28');

-- VERIFY
SELECT 'Projects' AS TableName, COUNT(*) AS Count FROM Projects
UNION ALL
SELECT 'Tasks' AS TableName, COUNT(*) AS Count FROM Tasks;
GO
SELECT * FROM Projects;
SELECT * FROM Tasks;
SELECT p.ProjectName, t.Title, t.Status, t.DueDate
FROM Projects p
JOIN Tasks t ON p.ProjectId = t.ProjectId;


-- VERIFY DATA
SELECT 'Projects' AS TableName, COUNT(*) AS Count FROM Projects
UNION ALL
SELECT 'Tasks' AS TableName, COUNT(*) AS Count FROM Tasks;
GO

SELECT * FROM Projects;
SELECT * FROM Tasks;
GO

-- VERIFY RELATIONSHIPS
SELECT 
    p.ProjectId,
    p.ProjectName,
    t.TaskId,
    t.Title,
    t.Status,
    t.DueDate,
    t.AssignedTo
FROM Projects p
JOIN Tasks t ON p.ProjectId = t.ProjectId
ORDER BY p.ProjectId, t.TaskId;
GO

-- VERIFY CONSTRAINTS WORK
PRINT 'Test 1: Try to insert invalid status (should fail):';
BEGIN TRY
    INSERT INTO Tasks (ProjectId, Title, AssignedTo, Status, DueDate)
    VALUES (1, 'Test Task', 'Test User', 'InvalidStatus', '2024-12-31');
    PRINT 'ERROR: Should have failed!';
END TRY
BEGIN CATCH
    PRINT '✓ Correctly rejected invalid status: ' + ERROR_MESSAGE();
END CATCH
GO

PRINT 'Test 2: Try to insert EndDate before StartDate (should fail):';
BEGIN TRY
    INSERT INTO Projects (ProjectName, ClientName, StartDate, EndDate)
    VALUES ('Test Project', 'Test Client', '2024-12-31', '2024-01-01');
    PRINT 'ERROR: Should have failed!';
END TRY
BEGIN CATCH
    PRINT '✓ Correctly rejected invalid dates: ' + ERROR_MESSAGE();
END CATCH
GO