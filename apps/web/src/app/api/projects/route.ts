import { NextResponse } from "next/server";
import slugify from "slugify";
import { prisma } from "@/lib/prisma";

function createSlug(value: string) {
  return slugify(value, {
    lower: true,
    strict: true,
    trim: true,
  });
}

async function getOrCreateDefaultTeam() {
  const existingTeam = await prisma.team.findFirst({
    where: {
      slug: "default-team",
    },
  });

  if (existingTeam) return existingTeam;

  return prisma.team.create({
    data: {
      name: "Default Team",
      slug: "default-team",
    },
  });
}

export async function GET() {
  try {
    const team = await getOrCreateDefaultTeam();

    const projects = await prisma.project.findMany({
      where: {
        teamId: team.id,
      },
      orderBy: {
        updatedAt: "desc",
      },
      include: {
        canvas: true,
        specs: true,
        aiJobs: true,
      },
    });

    return NextResponse.json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error("Failed to fetch projects:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch projects.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const title = String(body.title ?? "").trim();
    const description = String(body.description ?? "").trim();

    if (!title) {
      return NextResponse.json(
        {
          success: false,
          message: "Project title is required.",
        },
        { status: 400 }
      );
    }

    const team = await getOrCreateDefaultTeam();

    const baseSlug = createSlug(title);
    const uniqueSuffix = Date.now().toString(36);
    const slug = `${baseSlug}-${uniqueSuffix}`;

    const project = await prisma.project.create({
      data: {
        teamId: team.id,
        title,
        description: description || null,
        slug,
        roomId: `room-${slug}`,
        canvas: {
  create: {
    json: {
      nodes: [
        {
          id: "client",
          type: "architecture",
          position: { x: 80, y: 180 },
          width: 280,
          height: 140,
          data: {
            label: "Web / Mobile Client",
            technology: "Next.js, React Native",
            description: "User-facing applications for web and mobile customers.",
            kind: "client",
          },
        },
        {
          id: "api",
          type: "architecture",
          position: { x: 470, y: 160 },
          data: {
            label: "API Gateway",
            technology: "REST / GraphQL",
            description: "Routes client traffic, validates requests, and applies rate limits.",
            kind: "api",
          },
        },
        {
          id: "db",
          type: "architecture",
          position: { x: 900, y: 160 },
          data: {
            label: "PostgreSQL",
            technology: "Primary relational database",
            description: "Stores transactional application data.",
            kind: "database",
          },
        },
      ],
      edges: [
        {
          id: "client-api",
          source: "client",
          target: "api",
        },
        {
          id: "api-db",
          source: "api",
          target: "db",
        },
      ],
    },
  },
},
        activities: {
          create: {
            event: "project.created",
            metadata: {
              title,
            },
          },
        },
      },
      include: {
        canvas: true,
        specs: true,
        aiJobs: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        project,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create project:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create project.",
      },
      { status: 500 }
    );
  }
}