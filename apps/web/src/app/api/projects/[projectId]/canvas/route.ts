import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    projectId: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { projectId } = await context.params;

    const canvas = await prisma.canvas.findUnique({
      where: {
        projectId,
      },
    });

    if (!canvas) {
      return NextResponse.json(
        {
          success: false,
          message: "Canvas not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      canvas,
    });
  } catch (error) {
    console.error("Failed to fetch canvas:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch canvas.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { projectId } = await context.params;
    const body = await request.json();

    const json = body.json;

    if (!json || !Array.isArray(json.nodes) || !Array.isArray(json.edges)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid canvas payload.",
        },
        { status: 400 }
      );
    }

    const canvas = await prisma.canvas.upsert({
      where: {
        projectId,
      },
      create: {
        projectId,
        json,
        version: 1,
      },
      update: {
        json,
        version: {
          increment: 1,
        },
      },
    });

    await prisma.activity.create({
      data: {
        projectId,
        event: "canvas.updated",
        metadata: {
          version: canvas.version,
        },
      },
    });

    return NextResponse.json({
      success: true,
      canvas,
    });
  } catch (error) {
    console.error("Failed to update canvas:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update canvas.",
      },
      { status: 500 }
    );
  }
}