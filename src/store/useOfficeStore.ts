import { create } from 'zustand'
import type { Employee, Office } from '../types'

interface OfficeState {
  office: Office
  setEmployeeState: (employeeId: string, state: Employee['state']) => void
}

const initialOffice: Office = {
  rooms: [],
  employees: []
}

export const useOfficeStore = create<OfficeState>((set) => ({
  office: initialOffice,
  setEmployeeState: (employeeId, state) =>
    set((current) => ({
      office: {
        ...current.office,
        employees: current.office.employees.map((employee) =>
          employee.id === employeeId ? { ...employee, state } : employee
        )
      }
    }))
}))