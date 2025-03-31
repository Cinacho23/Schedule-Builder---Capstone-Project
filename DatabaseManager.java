import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.PreparedStatement;
import java.util.Arrays;

public class DatabaseManager {
    private static final String JDBC_URL = "jdbc:postgresql://capstone-2025-server-2.postgres.database.azure.com:5432/postgres?user=ygtnoobqsg&password=sysc4907-2425-capstone&sslmode=require";
    private static final String USERNAME = "ygtnoobqsg";
    private static final String PASSWORD = "sysc4907-2425-capstone";

    public static void main(String[] args) throws ClassNotFoundException {
        Class.forName("org.postgresql.Driver");
        try (Connection connection = DriverManager.getConnection(JDBC_URL, USERNAME, PASSWORD)) {
            System.out.println("Connection to the Database Successful!!!");

            createTables(connection); // Create tables with the new schema

            // Example use of the insertData function (if needed)
            /*
            insertData(connection, "Students",
                    new String[]{"Student_ID", "Email", "FK_Program_ID", "Year"},
                    new Object[]{101122222, "student@cmail.carleton.ca", 1, 1}
            );
            */
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    /**
     * Creates all tables based on the revised SQL schema.
     *
     * @param connection the active database connection
     * @throws SQLException if an SQL error occurs
     */
    private static void createTables(Connection connection) throws SQLException {
        String[] sqlStatements = {
            // Programs: holds program names only
            "CREATE TABLE IF NOT EXISTS Programs ( " +
                "    Program_ID SERIAL PRIMARY KEY, " +
                "    Program_Name VARCHAR(255) NOT NULL " +
                ");",

            // Students: stores first-year student data, with program reference
            "CREATE TABLE IF NOT EXISTS Students ( " +
                "    Student_ID INT PRIMARY KEY, " +
                "    Email VARCHAR(255) UNIQUE NOT NULL, " +
                "    FK_Program_ID INT NOT NULL, " +
                "    Year INT DEFAULT 1, " +
                "    FOREIGN KEY (FK_Program_ID) REFERENCES Programs(Program_ID) " +
                ");",

            // Days: lookup table for day codes (e.g., M, TR, MW)
            "CREATE TABLE IF NOT EXISTS Days ( " +
                "    Day_ID VARCHAR(20) PRIMARY KEY, " +
                "    Day_Name VARCHAR(50) NOT NULL " +
                ");",

            // Courses: holds course information
            "CREATE TABLE IF NOT EXISTS Courses ( " +
                "    Course_ID VARCHAR(20) PRIMARY KEY, " +
                "    Course_Name VARCHAR(255), " +
                "    Semester INT, " +
                "    Has_Lab BOOLEAN, " +
                "    Has_Tutorial BOOLEAN, " +
                "    Course_Type INT " +
                ");",

            // Course_Sections: lecture sections for courses
            "CREATE TABLE IF NOT EXISTS Course_Sections ( " +
                "    Section_ID VARCHAR(20) PRIMARY KEY, " +
                "    FK_Course_ID VARCHAR(20) NOT NULL, " +
                "    Days VARCHAR(20) NOT NULL, " +
                "    Start_Time INT, " +
                "    End_Time INT, " +
                "    Capacity INT, " +
                "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID), " +
                "    FOREIGN KEY (Days) REFERENCES Days(Day_ID) " +
                ");",

            // Lab_Sections: lab sections associated with courses
            "CREATE TABLE IF NOT EXISTS Lab_Sections ( " +
                "    Section_ID VARCHAR(20) PRIMARY KEY, " +
                "    FK_Course_ID VARCHAR(20) NOT NULL, " +
                "    Days VARCHAR(20) NOT NULL, " +
                "    Start_Time INT, " +
                "    End_Time INT, " +
                "    Capacity INT, " +
                "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID), " +
                "    FOREIGN KEY (Days) REFERENCES Days(Day_ID) " +
                ");",

            // Tutorial_Sections: tutorial sections associated with courses
            "CREATE TABLE IF NOT EXISTS Tutorial_Sections ( " +
                "    Section_ID VARCHAR(20) PRIMARY KEY, " +
                "    FK_Course_ID VARCHAR(20) NOT NULL, " +
                "    Days VARCHAR(20) NOT NULL, " +
                "    Start_Time INT, " +
                "    End_Time INT, " +
                "    Capacity INT, " +
                "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID), " +
                "    FOREIGN KEY (Days) REFERENCES Days(Day_ID) " +
                ");",

            // Blocks: groups schedules per program and season
            "CREATE TABLE IF NOT EXISTS Blocks ( " +
                "    Block_ID SERIAL PRIMARY KEY, " +
                "    FK_Program_ID INT NOT NULL, " +
                "    Block_Name VARCHAR(50), " +
                "    Season VARCHAR(20) NOT NULL, " +
                "    Num_Students INT, " +
                "    block_schedule JSON, " +
                "    variant INT, " +
                "    FOREIGN KEY (FK_Program_ID) REFERENCES Programs(Program_ID) " +
                ");",

            // Schedules: maps students to their assigned schedule (course, section, lab/tutorial)
            "CREATE TABLE IF NOT EXISTS Schedules ( " +
                "    Schedule_ID SERIAL PRIMARY KEY, " +
                "    FK_Block_ID INT NOT NULL, " +
                "    FK_Student_ID INT NOT NULL, " +
                "    FK_Course_ID VARCHAR(20) NOT NULL, " +
                "    FK_Course_Section VARCHAR(20) NOT NULL, " +
                "    FK_Lab_Section VARCHAR(20), " +
                "    FK_Tutorial_Section VARCHAR(20), " +
                "    Schedule_Priority INT, " +
                "    FOREIGN KEY (FK_Block_ID) REFERENCES Blocks(Block_ID), " +
                "    FOREIGN KEY (FK_Student_ID) REFERENCES Students(Student_ID), " +
                "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID), " +
                "    FOREIGN KEY (FK_Course_Section) REFERENCES Course_Sections(Section_ID), " +
                "    FOREIGN KEY (FK_Lab_Section) REFERENCES Lab_Sections(Section_ID), " +
                "    FOREIGN KEY (FK_Tutorial_Section) REFERENCES Tutorial_Sections(Section_ID) " +
                ");"
        };

        try (Statement stmt = connection.createStatement()) {
            for (String sql : sqlStatements) {
                stmt.executeUpdate(sql);
            }
            System.out.println("Tables created successfully!!!");
        }
    }

    /**
     * Inserts data into a specified table.
     *
     * @param connection the active database connection
     * @param tableName the name of the table to insert data into
     * @param columns an array of column names
     * @param values an array of corresponding values
     */
    public static void insertData(Connection connection, String tableName, String[] columns, Object[] values) {
        // Check if the number of columns matches the number of values
        if (columns.length != values.length) {
            throw new IllegalArgumentException("Number of columns and values must match.");
        }

        // Convert the columns into a comma-separated string
        String columnNames = String.join(", ", columns);

        // Create an array of placeholders "?" and join them with commas
        String[] placeholdersArray = new String[columns.length];
        Arrays.fill(placeholdersArray, "?");
        String placeholders = String.join(", ", placeholdersArray);

        // Build the SQL statement
        String sql = "INSERT INTO " + tableName + " (" + columnNames + ") VALUES (" + placeholders + ");";

        try (PreparedStatement stmt = connection.prepareStatement(sql)) {
            for (int i = 0; i < values.length; i++) {
                stmt.setObject(i + 1, values[i]); // replace placeholder with actual value
            }
            int rowsAffected = stmt.executeUpdate();
            System.out.println("Inserted " + rowsAffected + " row(s) into " + tableName);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
