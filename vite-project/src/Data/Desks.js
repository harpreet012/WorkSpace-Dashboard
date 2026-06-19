// Central data source for desks. In production this would come from an API.
// Status: 'available' | 'occupied' | 'reserved' | 'maintenance'

export const FLOORS = [
  { id: 'floor-1', name: 'Floor 1 — Engineering' },
  { id: 'floor-2', name: 'Floor 2 — Design & Product' },
  { id: 'floor-3', name: 'Floor 3 — Sales & Ops' },
]

const EQUIPMENT_POOL = [
  'Dual Monitor',
  'Standing Desk',
  'Docking Station',
  'Webcam',
  'Whiteboard Nearby',
]

function makeDesk(id, row, col, floorId, status, opts = {}) {
  return {
    id,
    row,
    col,
    floorId,
    status,
    isWindow: opts.isWindow ?? (col === 1 || col === 6),
    nearMeetingRoom: opts.nearMeetingRoom ?? false,
    equipment: opts.equipment ?? EQUIPMENT_POOL.slice(0, 1 + ((row + col) % 3)),
    occupant: opts.occupant ?? null,
    department: opts.department ?? 'Engineering',
    bookedUntil: opts.bookedUntil ?? null,
  }
}

function generateFloor1() {
  const statuses = ['available', 'available', 'occupied', 'available', 'reserved', 'occupied', 'maintenance', 'available']
  const names = ['Aarav Shah', 'Priya Nair', 'Dev Malhotra', 'Sara Khan', 'Rohit Verma', 'Ishita Roy']
  const desks = []
  let n = 1
  for (let row = 1; row <= 5; row++) {
    for (let col = 1; col <= 6; col++) {
      const status = statuses[(row * 6 + col) % statuses.length]
      desks.push(
        makeDesk(
          `F1-${String(n).padStart(2, '0')}`,
          row,
          col,
          'floor-1',
          status,
          {
            nearMeetingRoom: col === 6 && row <= 2,
            occupant: status === 'occupied' ? names[n % names.length] : null,
            bookedUntil: status === 'occupied' ? '6:00 PM' : status === 'reserved' ? '2:30 PM' : null,
          }
        )
      )
      n++
    }
  }
  return desks
}

function generateFloor2() {
  const statuses = ['available', 'occupied', 'available', 'reserved', 'available', 'available']
  const desks = []
  let n = 1
  for (let row = 1; row <= 4; row++) {
    for (let col = 1; col <= 5; col++) {
      const status = statuses[(row + col) % statuses.length]
      desks.push(
        makeDesk(`F2-${String(n).padStart(2, '0')}`, row, col, 'floor-2', status, {
          department: 'Design',
          nearMeetingRoom: row === 1,
          occupant: status === 'occupied' ? 'Maya Iyer' : null,
        })
      )
      n++
    }
  }
  return desks
}

function generateFloor3() {
  const statuses = ['available', 'available', 'occupied', 'available', 'maintenance']
  const desks = []
  let n = 1
  for (let row = 1; row <= 3; row++) {
    for (let col = 1; col <= 5; col++) {
      const status = statuses[(row + col) % statuses.length]
      desks.push(
        makeDesk(`F3-${String(n).padStart(2, '0')}`, row, col, 'floor-3', status, {
          department: 'Sales',
          occupant: status === 'occupied' ? 'Karan Mehta' : null,
        })
      )
      n++
    }
  }
  return desks
}

export const DESKS = [...generateFloor1(), ...generateFloor2(), ...generateFloor3()]

export const STATUS_META = {
  available: { label: 'Available', color: '#22C55E', bg: '#F0FDF4', border: '#BBF7D0' },
  occupied: { label: 'Occupied', color: '#EF4444', bg: '#FEF2F2', border: '#FECACA' },
  reserved: { label: 'Reserved', color: '#F59E0B', bg: '#FFFBEB', border: '#FDE68A' },
  maintenance: { label: 'Maintenance', color: '#64748B', bg: '#F1F5F9', border: '#E2E8F0' },
}

export const RECENT_ACTIVITY = [
  { id: 1, user: 'Priya Nair', action: 'booked desk F1-12', time: '5 min ago', type: 'booking' },
  { id: 2, user: 'Dev Malhotra', action: 'checked into F1-03', time: '18 min ago', type: 'checkin' },
  { id: 3, user: 'Sara Khan', action: 'cancelled reservation F2-08', time: '42 min ago', type: 'cancel' },
  { id: 4, user: 'Rohit Verma', action: 'booked desk F3-04 for tomorrow', time: '1 hr ago', type: 'booking' },
  { id: 5, user: 'System', action: 'flagged F1-19 for maintenance', time: '2 hr ago', type: 'maintenance' },
  { id: 6, user: 'Ishita Roy', action: 'extended booking on F2-02', time: '3 hr ago', type: 'booking' },
]

export const UPCOMING_RESERVATIONS = [
  { id: 1, deskId: 'F1-12', floor: 'Floor 1', date: 'Today', time: '2:00 PM – 6:00 PM', status: 'confirmed' },
  { id: 2, deskId: 'F2-05', floor: 'Floor 2', date: 'Tomorrow', time: '9:00 AM – 1:00 PM', status: 'confirmed' },
  { id: 3, deskId: 'F1-22', floor: 'Floor 1', date: 'Fri, Jun 20', time: 'Full Day', status: 'pending' },
]

export const WEEKLY_TRENDS = [
  { day: 'Mon', bookings: 38, occupancy: 72 },
  { day: 'Tue', bookings: 45, occupancy: 81 },
  { day: 'Wed', bookings: 51, occupancy: 89 },
  { day: 'Thu', bookings: 47, occupancy: 84 },
  { day: 'Fri', bookings: 33, occupancy: 61 },
  { day: 'Sat', bookings: 6, occupancy: 12 },
  { day: 'Sun', bookings: 3, occupancy: 6 },
]

export const PEAK_HOURS = [
  { hour: '8AM', usage: 22 }, { hour: '9AM', usage: 58 }, { hour: '10AM', usage: 84 },
  { hour: '11AM', usage: 91 }, { hour: '12PM', usage: 67 }, { hour: '1PM', usage: 54 },
  { hour: '2PM', usage: 88 }, { hour: '3PM', usage: 93 }, { hour: '4PM', usage: 79 },
  { hour: '5PM', usage: 48 }, { hour: '6PM', usage: 19 },
]

export const DEPARTMENT_USAGE = [
  { name: 'Engineering', value: 38, color: '#4F46E5' },
  { name: 'Design', value: 22, color: '#8B5CF6' },
  { name: 'Sales', value: 18, color: '#22C55E' },
  { name: 'Ops', value: 14, color: '#F59E0B' },
  { name: 'Other', value: 8, color: '#94A3B8' },
]