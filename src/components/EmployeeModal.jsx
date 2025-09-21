import React from 'react'
import { useState, useEffect } from 'react';
import Modal from 'react-modal';
import PropTypes from 'prop-types';
import '../App.css';

Modal.setAppElement('#root');

function EmployeeModal({ isOpen, closeModal, currentEmployee, addOrUpdateEmployee }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [position, setPosition] = useState('');

  useEffect(() => {
    if (currentEmployee) {
      setName(currentEmployee.name);
      setAge(currentEmployee.age);
      setPosition(currentEmployee.position);
    } else {
      setName('');
      setAge('');
      setPosition('');
    }
  }, [currentEmployee]);

  function handleSubmit(event) {
    event.preventDefault();
    const employee = {
      id: currentEmployee ? currentEmployee.id : undefined,
      name,
      age: parseInt(age),
      position,
    };
    addOrUpdateEmployee(employee);
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={closeModal} className="modal-content">
      <div>
        <h2>{currentEmployee ? 'แก้ไขข้อมูลพนักงาน' : 'เพิ่มพนักงาน'}</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <label htmlFor="name">ชื่อ</label>
          <input type="text" id='name' value={name} onChange={(e) => setName(e.target.value)} required />
          <label htmlFor="age">อายุ</label>
          <input type="number" id='age' value={age} onChange={(e) => setAge(e.target.value)} required />
          <label htmlFor="position">ตำแหน่ง</label>
          <input type="text" id='position' value={position} onChange={(e) => setPosition(e.target.value)} required />
          <button type='submit'>{currentEmployee ? "อัปเดตข้อมูล" : "บันทึกข้อมูล"}</button>
          <button type='button' onClick={closeModal}>ปิด</button>
        </form>
      </div>


    </Modal>
  )
}

EmployeeModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  currentEmployee: PropTypes.object,
  addOrUpdateEmployee: PropTypes.func.isRequired,
};

export default EmployeeModal