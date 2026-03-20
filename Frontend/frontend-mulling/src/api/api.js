// import axios from "axios";

// const handleFile = async (file) => {
//   if (!file) return;

//   if (!file.name.endsWith(".csv")) {
//     alert("Upload a valid CSV file.");
//     return;
//   }

//   setFileName(file.name);

//   const formData = new FormData();
//   formData.append("file", file); // IMPORTANT: name must be "file"

//   try {
//     const res = await axios.post(
//       "http://localhost:5000/api/analyze",
//       formData,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data"
//         }
//       }
//     );

//     console.log(res.data);
//     setUploadSuccess(true);

//   } catch (err) {
//     console.error(err);
//     alert("File upload failed. Check backend.");
//   }
// };