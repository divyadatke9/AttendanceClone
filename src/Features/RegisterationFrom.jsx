import React, { useState } from "react";
import InputFileld from "../Component/UI/InputFileld";
import Button from "../Component/UI/Buttons/Button";
import SuccessModal from "../Component/Model/SuccessModal";

export default function RegisterationFrom() {

  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      
      {/* CARD */}
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 md:p-8">
        
        {/* TITLE */}
        <h2 className="text-lg font-semibold mb-6">
          Registration
        </h2>

        {/* FORM GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

          <InputFileld label="Full Name" />
          <InputFileld label="Email" />

          <InputFileld label="Employee Code" />
          <InputFileld label="Technology" placeholder="Select Technology" />

          <InputFileld label="Date of Birth" placeholder="dd-mm-yyyy" />
          <InputFileld label="Phone Number" />

          <InputFileld label="Time" placeholder="Select Time" />
          <InputFileld label="Address" />

          <InputFileld label="Join Date" placeholder="dd-mm-yyyy" />
          <InputFileld label="Gender" placeholder="Select Gender" />

          <InputFileld label="Role" placeholder="Select Role" />
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-8">
          <Button label="Submit" onClick={() => setOpen(true)} />
        </div>
      </div>

      {/* SUCCESS MODAL */}
      <SuccessModal
        open={open}
        title="Registration Successfully"
        message="Thank you for register"
        buttonText="OK"
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
