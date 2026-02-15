export interface TimeSlab {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
}

export const TIME_SLABS: TimeSlab[] = [
  { id: 'morning', label: 'Morning (9 AM - 12 PM)', startTime: '09:00', endTime: '12:00' },
  { id: 'afternoon', label: 'Afternoon (12 PM - 3 PM)', startTime: '12:00', endTime: '15:00' },
  { id: 'evening', label: 'Evening (3 PM - 6 PM)', startTime: '15:00', endTime: '18:00' },
  { id: 'night', label: 'Night (6 PM - 9 PM)', startTime: '18:00', endTime: '21:00' }
];

export function getSlabLabel(slabId: string): string {
  const slab = TIME_SLABS.find(s => s.id === slabId);
  return slab?.label ?? slabId;
}

