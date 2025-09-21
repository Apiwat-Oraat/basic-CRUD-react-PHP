import PropTypes from 'prop-types';
import '../App.css'; 
export default function EmployeeList({ employees, openModal, deleteEmployee }) {
  return (
    <>
      <div className='container'>
        <h2>รายชื่อพนักงาน</h2>
        <table className='table'>
          <thead>
            <tr>
              <th>ID</th>
              <th>ชื่อ</th>
              <th>อายุ</th>
              <th>ตำแหน่ง</th>
              <th>การจัดการ</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.age}</td>
                <td>{employee.position}</td>
                <td>
                  <button name='edit' onClick={() => openModal(employee)}>แก้ไข</button>
                  <button name='delete'onClick={() => deleteEmployee(employee.id)}>ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </>
  );
}

EmployeeList.propTypes = {
  employees: PropTypes.array.isRequired,
  openModal: PropTypes.func.isRequired,
  deleteEmployee: PropTypes.func.isRequired,
};
