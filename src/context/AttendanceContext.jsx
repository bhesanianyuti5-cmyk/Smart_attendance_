import React, { createContext, useState, useContext } from 'react';
import { format } from 'date-fns';

const AttendanceContext = createContext();

// Pool of dummy students that get "scanned in"
const DUMMY_STUDENTS = [
  { id: 'STU001', name: 'Priya Sharma',    rollNo: 'CS2021001', color: '#6366f1' },
  { id: 'STU002', name: 'Rahul Verma',     rollNo: 'CS2021002', color: '#10b981' },
  { id: 'STU003', name: 'Ananya Singh',    rollNo: 'CS2021003', color: '#f59e0b' },
  { id: 'STU004', name: 'Karan Mehta',     rollNo: 'CS2021004', color: '#ef4444' },
  { id: 'STU005', name: 'Neha Gupta',      rollNo: 'CS2021005', color: '#8b5cf6' },
  { id: 'STU006', name: 'Aditya Kumar',    rollNo: 'CS2021006', color: '#06b6d4' },
  { id: 'STU007', name: 'Sneha Patel',     rollNo: 'CS2021007', color: '#ec4899' },
  { id: 'STU008', name: 'Vikram Joshi',    rollNo: 'CS2021008', color: '#14b8a6' },
  { id: 'STU009', name: 'Isha Reddy',      rollNo: 'CS2021009', color: '#f97316' },
  { id: 'STU010', name: 'Arjun Nair',      rollNo: 'CS2021010', color: '#0ea5e9' },
  { id: 'STU011', name: 'Megha Iyer',      rollNo: 'CS2021011', color: '#a855f7' },
  { id: 'STU012', name: 'Rohan Das',       rollNo: 'CS2021012', color: '#22c55e' },
  { id: 'STU013', name: 'Pooja Yadav',     rollNo: 'CS2021013', color: '#e11d48' },
  { id: 'STU014', name: 'Deepak Mishra',   rollNo: 'CS2021014', color: '#0891b2' },
  { id: 'STU015', name: 'Kavita Saxena',   rollNo: 'CS2021015', color: '#7c3aed' },
];

export const AttendanceProvider = ({ children }) => {
  const [presentStudents, setPresentStudents] = useState([]);
  const [scannedIndex, setScannedIndex] = useState(0);

  // Mark the next dummy student as present
  const markNextStudent = (subjectCode) => {
    if (scannedIndex >= DUMMY_STUDENTS.length) {
      return { success: false, error: 'All students are already marked present!' };
    }

    const student = DUMMY_STUDENTS[scannedIndex];
    const record = {
      ...student,
      subject: subjectCode,
      time: format(new Date(), 'hh:mm:ss a'),
      date: format(new Date(), 'yyyy-MM-dd'),
    };

    setPresentStudents(prev => [record, ...prev]);
    setScannedIndex(prev => prev + 1);
    return { success: true, student: record };
  };

  // Reset session (new subject)
  const resetSession = () => {
    setPresentStudents([]);
    setScannedIndex(0);
  };

  return (
    <AttendanceContext.Provider value={{ presentStudents, markNextStudent, resetSession, totalStudents: DUMMY_STUDENTS.length, scannedCount: scannedIndex }}>
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => useContext(AttendanceContext);
