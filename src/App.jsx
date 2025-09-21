import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EmployeeList from './components/EmployeeList';
import EmployeeModal from './components/EmployeeModal';
import Engine from './components/Engine';


function App() {
  const {
    employees,
    isOpen,
    currentEmployee,
    openModal,
    closeModal,
    addOrUpdateEmployee,
    deleteEmployee,
  } = Engine();

  return (
    <>
      <h1>ข้อมูลพนักงาน</h1>
      <button onClick={() => openModal(null)}>เพิ่มพนักงาน</button>
      <EmployeeList employees={employees} openModal={openModal} deleteEmployee={deleteEmployee} />
      <EmployeeModal
        isOpen={isOpen}
        closeModal={closeModal}
        currentEmployee={currentEmployee}
        addOrUpdateEmployee={addOrUpdateEmployee}
      />
    </>
  )
}

export default App
