import DetailComponent from "@/app/component/DetailComponent";
import React from "react";

export default async function page({ params }) {
  const { id } = await params;
  const res = await fetch(`http://localhost:3000/api/student/${id}`);

  const response = await res.json();
  const student = response.payload;
  return (
    <div>
      <DetailComponent student={student} />
    </div>
  );
}
