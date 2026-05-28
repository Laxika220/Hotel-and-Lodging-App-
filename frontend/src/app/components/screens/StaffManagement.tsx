import { Users, Clock, DollarSign, TrendingUp, Award, Calendar, CheckCircle, XCircle } from "lucide-react";

interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  status: "active" | "off-duty" | "on-leave";
  shift: string;
  attendance: number;
  rating: number;
  tasksCompleted: number;
  avatar: string;
}

const employees: Employee[] = [
  { id: 1, name: "Marcus Johnson", role: "Head Chef", department: "Kitchen", status: "active", shift: "Morning", attendance: 98, rating: 4.9, tasksCompleted: 156, avatar: "MJ" },
  { id: 2, name: "Sarah Williams", role: "Receptionist", department: "Front Desk", status: "active", shift: "Morning", attendance: 95, rating: 4.7, tasksCompleted: 203, avatar: "SW" },
  { id: 3, name: "David Chen", role: "Sous Chef", department: "Kitchen", status: "active", shift: "Evening", attendance: 97, rating: 4.8, tasksCompleted: 142, avatar: "DC" },
  { id: 4, name: "Emma Davis", role: "Housekeeper", department: "Housekeeping", status: "off-duty", shift: "Morning", attendance: 92, rating: 4.6, tasksCompleted: 189, avatar: "ED" },
  { id: 5, name: "James Wilson", role: "Waiter", department: "Restaurant", status: "active", shift: "Evening", attendance: 94, rating: 4.5, tasksCompleted: 167, avatar: "JW" },
  { id: 6, name: "Lisa Brown", role: "Manager", department: "Management", status: "on-leave", shift: "Full Day", attendance: 99, rating: 5.0, tasksCompleted: 234, avatar: "LB" },
];

const shifts = [
  { time: "Morning", hours: "6:00 AM - 2:00 PM", staff: 12, required: 15 },
  { time: "Evening", hours: "2:00 PM - 10:00 PM", staff: 14, required: 15 },
  { time: "Night", hours: "10:00 PM - 6:00 AM", staff: 6, required: 8 },
];

const statusConfig = {
  active: { label: "On Duty", color: "text-green-700", bgColor: "bg-green-100" },
  "off-duty": { label: "Off Duty", color: "text-slate-600", bgColor: "bg-slate-100" },
  "on-leave": { label: "On Leave", color: "text-amber-700", bgColor: "bg-amber-100" },
};

export function StaffManagement() {
  const activeStaff = employees.filter((e) => e.status === "active").length;
  const totalPayroll = 45820;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Staff Management</h1>
          <p className="text-slate-600 mt-1">Employee attendance, shifts, and performance</p>
        </div>
        <button className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/30">
          Add Employee
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Total Employees</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-2">{employees.length}</h3>
              <p className="text-xs text-green-600 mt-1">{activeStaff} currently active</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Monthly Payroll</p>
              <h3 className="text-3xl font-bold text-green-600 mt-2">${totalPayroll.toLocaleString()}</h3>
              <p className="text-xs text-slate-500 mt-1">For {employees.length} employees</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Avg Attendance</p>
              <h3 className="text-3xl font-bold text-blue-600 mt-2">95.8%</h3>
              <p className="text-xs text-slate-500 mt-1">This month</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-600 text-sm">Avg Performance</p>
              <h3 className="text-3xl font-bold text-amber-600 mt-2">4.8</h3>
              <p className="text-xs text-slate-500 mt-1">Out of 5.0</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Shift Schedule */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-6 h-6 text-blue-600" />
          <h3 className="font-bold text-lg text-slate-900">Today's Shift Schedule</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {shifts.map((shift) => (
            <div key={shift.time} className="p-5 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-slate-900">{shift.time} Shift</h4>
                  <p className="text-sm text-slate-600">{shift.hours}</p>
                </div>
                <Calendar className="w-5 h-5 text-slate-400" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Staffed:</span>
                <span className={`font-bold ${shift.staff >= shift.required ? "text-green-600" : "text-red-600"}`}>
                  {shift.staff} / {shift.required}
                </span>
              </div>
              <div className="mt-3 w-full bg-slate-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${shift.staff >= shift.required ? "bg-green-500" : "bg-red-500"}`}
                  style={{ width: `${(shift.staff / shift.required) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Employee List */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-bold text-lg text-slate-900">Employee Directory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Employee</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Department</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Shift</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Status</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Attendance</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Rating</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Tasks</th>
                <th className="text-left p-4 text-sm font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => {
                const config = statusConfig[employee.status];
                return (
                  <tr key={employee.id} className="border-b border-slate-100 hover:bg-slate-50 transition-all">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {employee.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{employee.name}</p>
                          <p className="text-xs text-slate-500">{employee.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-slate-600">{employee.department}</td>
                    <td className="p-4 text-sm text-slate-600">{employee.shift}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color} ${config.bgColor}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-200 rounded-full h-2 w-16">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${employee.attendance}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-slate-900">{employee.attendance}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <span className="text-amber-500">★</span>
                        <span className="font-medium text-slate-900">{employee.rating}</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-900">{employee.tasksCompleted}</td>
                    <td className="p-4">
                      <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium">
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-amber-600" />
            <h3 className="font-bold text-lg text-slate-900">Top Performers This Month</h3>
          </div>
          <div className="space-y-3">
            {employees
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 5)
              .map((employee, idx) => (
                <div key={employee.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      #{idx + 1}
                    </span>
                    <div>
                      <p className="font-medium text-slate-900">{employee.name}</p>
                      <p className="text-xs text-slate-600">{employee.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <span className="text-amber-500">★</span>
                      <span className="font-bold text-slate-900">{employee.rating}</span>
                    </div>
                    <p className="text-xs text-slate-600">{employee.tasksCompleted} tasks</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h3 className="font-bold text-lg text-slate-900">Task Assignment</h3>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-slate-900">Room Cleaning - Floor 2</p>
                <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">Assigned</span>
              </div>
              <p className="text-sm text-slate-600 mb-2">Assigned to: Emma Davis</p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-3 h-3" />
                <span>Due in 2 hours</span>
              </div>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-slate-900">Kitchen Prep - Breakfast</p>
                <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">In Progress</span>
              </div>
              <p className="text-sm text-slate-600 mb-2">Assigned to: Marcus Johnson</p>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-3 h-3" />
                <span>Started 30 mins ago</span>
              </div>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-slate-900">Guest Check-in - VIP</p>
                <span className="text-xs bg-amber-600 text-white px-2 py-1 rounded">Pending</span>
              </div>
              <p className="text-sm text-slate-600 mb-2">Unassigned</p>
              <button className="text-xs text-amber-700 font-medium hover:underline">Assign Now →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
