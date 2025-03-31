# **SYSC 4907 - Group 73 Capstone Project**  
## **First-Year B.Eng Schedule Generator**  

The **First-Year B.Eng Schedule Generator** is a web application that automates student schedule generation. It creates optimized schedules for first-year students enrolled in a **Bachelor of Engineering** program at **Carleton University**.  

## 🚀 **Clone the Repository**  

```bash
git clone https://github.com/npono21/SYSC-4907-73---Capstone-Project.git
```

## ▶️ **Run the Application**  

```bash
cd SYSC-4907-73---Capstone-Project  # If not already in the project directory

# Start the backend server
cd server
npm install
npm run start

# Start the frontend client
cd ../client
npm install
npm run client
```

## 🛠 **How to Use**  

1️⃣ **Enter the application** by clicking `Enter`.  

2️⃣ **Upload a student roster** by selecting `Choose File` in **Step 1**. Once uploaded, `No file chosen` will update to the selected file's name.  
   > ⚠️ **File Requirements:**  
   > - Format: `.csv`  
   > - Columns:  
   >   - **Student_ID** (e.g., `100000000`)  
   >   - **Email** (e.g., `johndoe@cmail.carleton.ca`)  
   >   - **Program** (e.g., `Software Engineering`)  

3️⃣ **Upload a course roster** by selecting `Choose File` in **Step 2**. Once uploaded, `No file chosen` will update to the selected file's name.  
   > ⚠️ **File Requirements:**  
   > - Format: `.csv`  
   > - Columns:  
   >   - **Term** (e.g., `1`)  
   >   - **Name** (e.g., `Statics`)  
   >   - **CRSE** (e.g., `ECOR1045`)  
   >   - **SEQ** (e.g., `A`, `L1`, `B2`)  
   >   - **INSTR_TYPE** (e.g., `LEC`, `LAB`)  
   >   - **DAYS** (e.g., `MW`, `M`, `F`, `T`)  
   >   - **START_TIME** (e.g., `1005`)  
   >   - **END_TIME** (e.g., `1125`)  
   >   - **CAP** (e.g., `100`)  

4️⃣ Click **"Generate Course Schedules"** to generate schedules.  

5️⃣ **View and export** the generated schedule using the available options.  

---

## 👥 **Contributors**  

| Name                      | Role                                  |  
|---------------------------|--------------------------------------|  
| **Nicholai Ponomarev**    | Frontend Development                 |  
| **Keegan Engel**          | Database Design                      |  
| **Antonio Cinotti Ballarte** | Scheduling Algorithm Implementation |  
| **Abolarinwa Elegbede**   | Schedule Ranking Algorithm           |  

---

## 📜 **License**  

This project is licensed under the [MIT License](https://choosealicense.com/licenses/mit/).  
