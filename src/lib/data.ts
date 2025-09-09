export type Camp = {
  id: string;
  name: string;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  beds: {
    emergency: {
      available: number;
      engaged: number;
      total: number;
    };
    normal: {
      available: number;
      total: number;
    };
  };
  doctors: {
    available: number;
  };
  patientCount: number;
};

export const camps: Camp[] = [
  {
    id: "camp-1",
    name: "Ram Ghat Medical Post",
    location: {
      address: "Near Ram Ghat, Ujjain",
      lat: 23.188,
      lng: 75.777,
    },
    beds: {
      emergency: { available: 5, engaged: 3, total: 8 },
      normal: { available: 12, total: 20 },
    },
    doctors: { available: 4 },
    patientCount: 45,
  },
  {
    id: "camp-2",
    name: "Datta Akhara Ghat Aid Station",
    location: {
      address: "Datta Akhara Area, Ujjain",
      lat: 23.192,
      lng: 75.77,
    },
    beds: {
      emergency: { available: 2, engaged: 8, total: 10 },
      normal: { available: 5, total: 30 },
    },
    doctors: { available: 6 },
    patientCount: 82,
  },
  {
    id: "camp-3",
    name: "Mangalnath Zone Health Camp",
    location: {
      address: "Near Mangalnath Temple, Ujjain",
      lat: 23.206,
      lng: 75.764,
    },
    beds: {
      emergency: { available: 8, engaged: 1, total: 9 },
      normal: { available: 18, total: 25 },
    },
    doctors: { available: 5 },
    patientCount: 61,
  },
  {
    id: "camp-4",
    name: "Harsiddhi Health Point",
    location: {
      address: "Harsiddhi Mandir Road, Ujjain",
      lat: 23.181,
      lng: 75.767,
    },
    beds: {
      emergency: { available: 0, engaged: 8, total: 8 },
      normal: { available: 10, total: 15 },
    },
    doctors: { available: 3 },
    patientCount: 35,
  },
  {
    id: "camp-5",
    name: "Mahakal Van Wellness Center",
    location: {
      address: "Mahakaleshwar Temple Complex, Ujjain",
      lat: 23.182,
      lng: 75.769,
    },
    beds: {
      emergency: { available: 10, engaged: 5, total: 15 },
      normal: { available: 30, total: 40 },
    },
    doctors: { available: 8 },
    patientCount: 112,
  },
  {
    id: "camp-6",
    name: "Siddhvat Ghat First Aid",
    location: {
      address: "Siddhvat Ghat, Ujjain",
      lat: 23.168,
      lng: 75.75,
    },
    beds: {
      emergency: { available: 3, engaged: 2, total: 5 },
      normal: { available: 8, total: 10 },
    },
    doctors: { available: 2 },
    patientCount: 22,
  },
];
