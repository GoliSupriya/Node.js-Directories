# 🗂️ Node.js File System (fs) Module – Directory Operations

This project demonstrates how to use Node.js’s built-in **File System (fs)** module to perform various **directory-related operations** such as creating, reading, renaming, deleting, and watching directories. It covers both **asynchronous** and **synchronous** methods.

---

## 💡 Overview

This project helps you understand how the **fs module** works for directory management in Node.js.
It includes operations like:

* 📁 Creating directories
* 📂 Reading directory contents
* ✏️ Renaming directories
* ❌ Deleting directories (including non-empty ones)
* 👀 Watching directories for changes
* 📊 Viewing directory statistics

---

## 🧰 Technologies Used

* ⚙️ Node.js
* 🧩 fs (File System) Module

---

## 🚀 Steps to Run

1. ✅ Make sure **Node.js** is installed on your system.
2. 📄 Save the code in a file (for example, `index.js`).
3. 💻 Open your terminal and navigate to the project folder.
4. ▶️ Run the program using the command:
   **`node index.js`**

---

## 📘 Description of Operations

**1️⃣ Create Directory (Asynchronous)**
Creates a new directory using an asynchronous function that doesn’t block other code execution.

**2️⃣ Create Directory (Synchronous)**
Creates a directory using a synchronous method — execution halts until the directory is created.

**3️⃣ Read Directory**
Reads and lists all files and folders inside the specified path.

**4️⃣ Read Directory (Synchronous)**
Performs the same task synchronously and logs the results immediately.

**5️⃣ Rename Directory**
Changes the name of an existing directory.

**6️⃣ Remove Empty Directory**
Deletes a directory only if it’s empty.

**7️⃣ Remove Directory Containing Files**
Deletes a directory along with all files and subfolders using recursive deletion.

**8️⃣ Get Directory Statistics**
Displays metadata such as creation time, modification time, size, and permissions.

**9️⃣ Watch Directory**
Monitors a directory for real-time changes (file creation, modification, or deletion) and logs the event type and filename.

---

## 🧠 Key Concepts

* ⚡ **Asynchronous methods** allow code to continue executing while operations complete in the background.
* ⏸️ **Synchronous methods** block execution until the operation finishes.
* 🧱 **Error handling** ensures smooth operation and prevents crashes.
* 🔁 **Recursive deletion** helps remove directories containing multiple files or folders.
* 👀 **File watching** detects and logs live file system changes.

---

## 🧪 Example Output

* ✅ Directory created successfully
* 📂 Files listed from the current directory
* ✏️ Directory renamed successfully
* ❌ Directory deleted successfully
* 📊 Directory statistics displayed
* 🔔 File change or rename detected

---

## 🏁 Conclusion

This project is a simple and practical example of working with directories using Node.js’s **fs module**.
It’s ideal for beginners who want to learn **file system manipulation** and understand the difference between **asynchronous** and **synchronous** operations in Node.js.

---

