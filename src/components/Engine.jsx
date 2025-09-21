import { useState, useEffect } from "react";
import axios from "axios";

export default function Engine(){
    const [employees, setEmployees] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [currentEmployee, setCurrentEmployee] = useState(null);
    const [URL] = useState("http://localhost/react_workschop2/project2/restapi/api.php");

    async function fetchEmployees() {
      try {
        const response = await axios.get(URL);
        setEmployees(response.data);
      } catch (error){
        console.error("Error fetching employees:", error);
      }
    }

    useEffect(()=>{
      fetchEmployees();
    }, []);

    function openModal(employee){
      setCurrentEmployee(employee);
      setIsOpen(true);
    };

    function closeModal(){
      setIsOpen(false);
      setCurrentEmployee(null);
    };

    async function addOrUpdateEmployee(employee){
      try {
        if (currentEmployee) {
          await axios.put(URL, employee, {
            headers: {"Content-Type": "application/json"},
          });
        } else {
          await axios.post(URL, employee, {
            headers: {"Content-Type": "application/json"},
          });
        }

        fetchEmployees();
        closeModal();
      } catch (error) {
        console.error("Error adding/updating employee:", error);
      }
    }

    async function deleteEmployee(id){
      try {
        await axios.delete(`${URL}/${id}`);
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee:", error);
      }
    }
    return {
      employees, isOpen, currentEmployee, openModal,
      closeModal, addOrUpdateEmployee, deleteEmployee,
    };
}