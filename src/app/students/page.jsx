import React from "react";
import CardComponent from "../component/CardComponent";

export default async function page() {
  const student = await fetch("http://localhost:3000/api/student", {
    cache: "no-store",
  });
  const data = await student.json();
  const students = data.payload;

  return (
    <div>
      {students.map((student) => (
        <CardComponent key={student.id} student={student} />
      ))}
    </div>
  );
}
