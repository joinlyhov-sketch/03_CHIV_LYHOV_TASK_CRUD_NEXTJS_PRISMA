import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(_, { params }) {
  const { id } = await params;
  const student = await prisma.studentTable.findUnique({
    where: {
      id: +id,
    },
  });
  return NextResponse.json({
    status: 200,
    message: `Get student id : ${id} successfully`,
    payload: student,
  });
}

export async function DELETE(_, { params }) {
  const { id } = await params;
  await prisma.studentTable.delete({
    where: {
      id: +id,
    },
  });
  return NextResponse.json({
    status: 200,
    message: `Use id ${id} deleted successfully`,
  });
}

export async function PUT(request, { params }) {
  const body = await request.json();
  const { id } = await params;

  const updateStudent = await prisma.studentTable.update({
    data: {
      name: body.name,
      email: body.email,
      class: body.class,
    },
    where: {
      id: +id,
    },
  });
  return NextResponse.json({
    status: 200,
    message: `Update student ${id} successful`,
    payload: updateStudent,
  });
}
