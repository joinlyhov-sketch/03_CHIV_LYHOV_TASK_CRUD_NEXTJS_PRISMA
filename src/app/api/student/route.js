import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const studentData = await prisma.studentTable.findMany();
  return NextResponse.json({
    status: 200,
    message: "get all students successfully",
    payload: studentData,
  });
}

// Search Name

// export async function GET(request) {
//   const { searchParams } = new URL(request.url);
//   const name = searchParams.get("name");
//   const searchByName = await prisma.studentTable.findMany({
//     where: {
//       name: {
//         contains: name,
//         mode: "insensitive",
//       },
//     },
//   });

//   return NextResponse.json({
//     status: 200,
//     message: "Search student by name successfully",
//     payload: searchByName,
//   });
// }

export async function POST(request) {
  const body = await request.json();
  const addStudent = await prisma.studentTable.create({
    data: {
      name: body.name,
      email: body.email,
      class: body.class,
    },
  });
  return NextResponse.json({
    status: 201,
    message: "Add new student successfully",
    payload: addStudent,
  });
}
