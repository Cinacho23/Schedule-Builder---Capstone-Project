import React, { useState } from "react";
import CSVReader from "react-csv-reader";

const FileUpload = () => {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [courseHeaders, setCourseHeaders] = useState([]);
  const [studentHeaders, setStudentHeaders] = useState([]);
  const [courseFile, setCourseFile] = useState(null);
  const [studentFile, setStudentFile] = useState(null);

  const handleCourseUpload = (data, fileInfo) => {
    if (data && data.length > 0) {
      setCourseFile(fileInfo.name);
      setCourseHeaders(data[0]);
      setCourses(data.slice(1));
    }
  };

  const handleStudentUpload = (data, fileInfo) => {
    if (data && data.length > 0) {
      setStudentFile(fileInfo.name);
      setStudentHeaders(data[0]);
      setStudents(data.slice(1));
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Upload Course &amp; Student Files
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Course Upload */}
        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <h2 className="text-lg font-semibold mb-2">Upload Courses</h2>
          <CSVReader
            onFileLoaded={handleCourseUpload}
            parserOptions={{ skipEmptyLines: true }}
          />
          {courseFile && (
            <p className="mt-2 text-sm text-gray-500">Uploaded: {courseFile}</p>
          )}
        </div>

        {/* Student Upload */}
        <div className="border rounded-lg p-4 shadow-sm bg-white">
          <h2 className="text-lg font-semibold mb-2">Upload Students</h2>
          <CSVReader
            onFileLoaded={handleStudentUpload}
            parserOptions={{ skipEmptyLines: true }}
          />
          {studentFile && (
            <p className="mt-2 text-sm text-gray-500">
              Uploaded: {studentFile}
            </p>
          )}
        </div>
      </div>

      {/* Display Tables */}
      <div className="mt-8">
        {courses.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Courses</h2>
            <div className="overflow-x-auto border rounded-lg">
              <table className="min-w-full bg-white border">
                <thead>
                  <tr className="bg-gray-200">
                    {courseHeaders.map((header, index) => (
                      <th key={index} className="px-4 py-2 border">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {courses.map((row, index) => (
                    <tr key={index} className="border">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-2 border">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {students.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Students</h2>
            <div className="overflow-x-auto border rounded-lg">
              <table className="min-w-full bg-white border">
                <thead>
                  <tr className="bg-gray-200">
                    {studentHeaders.map((header, index) => (
                      <th key={index} className="px-4 py-2 border">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {students.map((row, index) => (
                    <tr key={index} className="border">
                      {row.map((cell, i) => (
                        <td key={i} className="px-4 py-2 border">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
