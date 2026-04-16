// import React from 'react';
// import Sidebar from '../components/Sidebar';

// const Admin = () => {
//   const flags = [
//     { id: 1, title: 'MERN Stack Dev', uploader: '@AlexCode', reason: 'Inappropriate Content' },
//     { id: 2, title: 'Intro to Organic Chem', uploader: '@AlexCode', reason: 'Copyright Violation' },
//   ];

//   return (
//     <div className="dashboard-layout">
//       <Sidebar />
//       <main className="admin-content">
//         <h1>Moderation Queue</h1>
        
//         {/* Statistics Row */}
//         <div className="stats-grid">
//           <div className="chart-placeholder">System Flags by Category (Bar Chart)</div>
//           <div className="chart-placeholder">Flags by Date (Line Chart)</div>
//         </div>

//         {/* Table View */}
//         <table className="admin-table">
//           <thead>
//             <tr>
//               <th>Note Title</th>
//               <th>Uploader</th>
//               <th>Reason</th>
//               <th>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {flags.map(flag => (
//               <tr key={flag.id}>
//                 <td>{flag.title}</td>
//                 <td>{flag.uploader}</td>
//                 <td>{flag.reason}</td>
//                 <td>
//                   <button className="approve-btn">Approve</button>
//                   <button className="delete-btn">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </main>
//     </div>
//   );
// };

// export default Admin;