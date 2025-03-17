import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;
import java.sql.*;
import java.util.Arrays;

public class DatabaseManager {
    private static final String JDBC_URL = "jdbc:postgresql://capstone-2025-server.postgres.database.azure.com:5432/postgres?user=ygtnoobqsg&password=sysc4907-2425-capstone&sslmode=require";
    private static final String USERNAME = "ygtnoobqsg";
    private static final String PASSWORD = "sysc4907-2425-capstone";

    public static void main(String[] args) throws ClassNotFoundException{
        Class.forName("org.postgresql.Driver");
        try (Connection connection = DriverManager.getConnection(JDBC_URL, USERNAME, PASSWORD)) {
            System.out.println("Connection to the Database Sucessful!!!");

            createTables(connection); // CREATE THE TABLES !!!


            //insertSampleData(connection); USE OF THE INSERT DATA FUNCTION

            /* Sample use of the insertData function
            insertData(connection, "Students",
                    new String[]{"Student_ID", "Email", "FK_Program_ID", "FK_Block_ID", "Year"},
                    new Object[]{"101122222", "student@cmail.carleton.ca", 1, 1, 1}
            );*/


        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    /**
     * Connects to Azure database and then creates all tables as per sql schema
     *
     * @param connection
     * @throws SQLException
     */
    private static void createTables(Connection connection) throws SQLException {
        String[] sqlStatements = {
                "CREATE TABLE IF NOT EXISTS Students ( " +
                        "    Student_ID SERIAL PRIMARY KEY, " +
                        "    Email VARCHAR(255) UNIQUE, " +
                        "    FK_Program_ID INT, " +
                        "    FK_Block_ID INT, " +
                        "    Year INT DEFAULT 1, " +
                        "    FOREIGN KEY (FK_Program_ID) REFERENCES Programs(Program_ID), " +
                        "    FOREIGN KEY (FK_Block_ID) REFERENCES Blocks(Block_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Programs ( " +
                        "    Program_ID SERIAL PRIMARY KEY, " +
                        "    Program_Name VARCHAR(255), " +
                        "    Num_Students INT, " +
                        "    Num_Blocks_20h INT, " +
                        "    Num_Blocks_10h INT " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Blocks ( " +
                        "    Block_ID SERIAL PRIMARY KEY, " +
                        "    FK_Program_ID INT, " +
                        "    Is_Completed BOOLEAN, " +
                        "    Num_Students INT, " +
                        "    FOREIGN KEY (FK_Program_ID) REFERENCES Programs(Program_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Courses ( " +
                        "    Course_ID VARCHAR(10) PRIMARY KEY, " +
                        "    Course_Name VARCHAR(100), " +
                        "    Semester INT, " +
                        "    Has_Lab BOOLEAN, " +
                        "    Has_Tutorial BOOLEAN, " +
                        "    Course_Type INT " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Days ( " +
                        "    Day_ID VARCHAR(255) PRIMARY KEY, " +
                        "    Day VARCHAR(255) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Course_Sections ( " +
                        "    Section_ID VARCHAR(10) PRIMARY KEY, " +
                        "    FK_Course_ID VARCHAR(255), " +
                        "    FK_Days VARCHAR(255), " +
                        "    Start_Time INT, " +
                        "    End_Time INT, " +
                        "    Capacity INT, " +
                        "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID), " +
                        "    FOREIGN KEY (FK_Days) REFERENCES Days(Day_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Labs ( " +
                        "    Lab_ID SERIAL PRIMARY KEY, " +
                        "    FK_Course_ID VARCHAR(255), " +
                        "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Lab_Sections ( " +
                        "    Section_ID SERIAL PRIMARY KEY, " +
                        "    FK_Lab_ID INT, " +
                        "    Section_Name VARCHAR(255), " +
                        "    FK_Days VARCHAR(255), " +
                        "    Start_Time INT, " +
                        "    End_Time INT, " +
                        "    Capacity INT, " +
                        "    FOREIGN KEY (FK_Lab_ID) REFERENCES Labs(Lab_ID), " +
                        "    FOREIGN KEY (FK_Days) REFERENCES Days(Day_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Tutorials ( " +
                        "    Tutorial_ID SERIAL PRIMARY KEY, " +
                        "    FK_Course_ID VARCHAR(255), " +
                        "    FOREIGN KEY (FK_Course_ID) REFERENCES Courses(Course_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Tutorial_Sections ( " +
                        "    Section_ID SERIAL PRIMARY KEY, " +
                        "    FK_Tutorial_ID INT, " +
                        "    Section_Name VARCHAR(255), " +
                        "    FK_Days VARCHAR(255), " +
                        "    Start_Time INT, " +
                        "    End_Time INT, " +
                        "    Capacity INT, " +
                        "    FOREIGN KEY (FK_Tutorial_ID) REFERENCES Tutorials(Tutorial_ID), " +
                        "    FOREIGN KEY (FK_Days) REFERENCES Days(Day_ID) " +
                        ");",

                "CREATE TABLE IF NOT EXISTS Schedules ( " +
                        "    Schedule_ID SERIAL PRIMARY KEY, " +
                        "    FK_Block_ID INT, " +
                        "    FK_Course_ID VARCHAR(255), " +
                        "    FK_Course_Section VARCHAR(255), " +
                        "    FK_Tutorial_Section INT, " +
                        "    FK_Lab_Section INT, " +
                        "    Schedule_Priority INT, " +
                        "    FOREIGN KEY (FK_Block_ID) REFERENCES Blocks(Block_ID), " +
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

    //THIS FUNCTION IS IRRELEVANT
    /*
    private static void insertSampleData(Connection connection) throws SQLException {
        String[] sampleData = {

                "INSERT INTO Students (Student_ID,Email, FK_Program_ID, FK_Block_ID, Year) VALUES " +
                        "('101177777', 'Example@cmail.carleton.ca', 1, 1, 1), " +
                        "ON CONFLICT DO NOTHING;"
        };
        //Student ID = 101177777
        //Email = Example@cmail.carleton.ca
        //FK_Program = 1
        //FK_BlOCK_ID = 1
        //Year = 1

        try (Statement stmt = connection.createStatement()) {
            for (String sql : sampleData) {
                stmt.executeUpdate(sql);
            }
            System.out.println("Sample data inserted successfully!");
        }
    }*/

    /**
     * Inserts data in to table based on user input
     * @param connection Connection to database
     * @param tableName the table that the user will specify
     * @param columns The column names that will recieve the values
     * @param values Data values that are being inserted
     */
    public static void insertData(Connection connection, String tableName, String[] columns, Object[] values) {

        // Included to ensure that the columns match number of values
        // 2 columns 2 vals = good, 2 columns, 3 vals = error
        if (columns.length != values.length) {
            throw new IllegalArgumentException("Number of columns and values must match.");
        }


        //Convert the columns into an array
        //EX. input == String[] columns = {"Student_ID", "Email", "FK_Program_ID"};
        // output == "Student_ID, Email, FK_Program_ID"
        String columnNames = String.join(", ", columns);


        //Creates an array of placeholders "?" and joins them via the comma(,)
        //EX. if columns.length == 3, placeholders == "?, ?, ?", placeholdersArray = ["?", "?", "?"];
        String[] placeholdersArray = new String[columns.length];
        Arrays.fill(placeholdersArray, "?");
        String placeholders = String.join(", ", placeholdersArray);

        //Build the sql statement
        String sql = "INSERT INTO " + tableName + " (" + columnNames + ") VALUES (" + placeholders + ");";

        try (PreparedStatement stmt = connection.prepareStatement(sql)) {
            for (int i = 0; i < values.length; i++) {
                stmt.setObject(i + 1, values[i]); // replace ? obj with the actual vals.
            }
            int rowsAffected = stmt.executeUpdate();
            System.out.println("Inserted " + rowsAffected + " row(s) into " + tableName);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }// Database clear or same year by year
    //Syntax for year
}
