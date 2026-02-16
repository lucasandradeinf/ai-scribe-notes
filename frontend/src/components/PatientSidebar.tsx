import type { Patient } from "../types/patients";

interface Props {
  patient: Patient;
}

export default function PatientSidebar({ patient }: Props) {
  return (
    <div className="bg-white p-6 rounded-lg shadow border">
      <h3 className="text-lg font-semibold mb-4">Patient Info</h3>

      <div className="space-y-3 text-sm text-slate-700">
        <div>
          <p className="font-medium">Name</p>
          <p>{patient.name}</p>
        </div>

        <div>
          <p className="font-medium">DOB</p>
          <p>{new Date(patient.dob).toLocaleDateString()}</p>
        </div>

        <div>
          <p className="font-medium">ID</p>
          <p>{patient.id}</p>
        </div>
      </div>
    </div>
  );
}
