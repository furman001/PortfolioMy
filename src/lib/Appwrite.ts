import { Account, Client, Databases, ID, Models, Query } from "appwrite";

export type AppwriteEnv = {
  endpoint: string;
  projectId: string;
  databaseId: string;
  projectsCollectionId: string;
};

function optional(value: string | undefined) {
  return value?.trim() ? value : undefined;
}

export const appwriteEnv = {
  endpoint: optional(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT),
  projectId: optional(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID),
  databaseId: optional(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID),
  projectsCollectionId: optional(
    process.env.NEXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID
  )
} as const;

export const isAppwriteConfigured = Boolean(
  appwriteEnv.endpoint &&
    appwriteEnv.projectId &&
    appwriteEnv.databaseId &&
    appwriteEnv.projectsCollectionId
);

const client = new Client();
if (appwriteEnv.endpoint) client.setEndpoint(appwriteEnv.endpoint);
if (appwriteEnv.projectId) client.setProject(appwriteEnv.projectId);

export const account = new Account(client);
export const databases = new Databases(client);

export type ProjectDoc = Models.Document & {
  title: string;
  subtitle?: string;
  description: string;
  model?: string;
  tools?: string[];
  tags?: string[];
  href?: string;
  featured?: boolean;
  order?: number;
};

export async function getCurrentUser() {
  try {
    return await account.get();
  } catch {
    return null;
  }
}

export async function loginEmailPassword(email: string, password: string) {
  return await account.createEmailPasswordSession(email, password);
}

export async function logout() {
  try {
    await account.deleteSession("current");
  } catch {
    // ignore
  }
}

export async function listProjects(): Promise<ProjectDoc[]> {
  if (!isAppwriteConfigured) return [];
  const res = await databases.listDocuments<ProjectDoc>(
    appwriteEnv.databaseId!,
    appwriteEnv.projectsCollectionId!,
    [
      Query.orderAsc("order"),
      Query.orderDesc("$createdAt"),
      Query.limit(50)
    ]
  );
  return res.documents;
}

export type ProjectInput = Omit<
  ProjectDoc,
  keyof Models.Document | "$databaseId" | "$collectionId" | "$permissions"
>;

export async function createProject(input: ProjectInput) {
  if (!isAppwriteConfigured) {
    throw new Error(
      "Appwrite is not configured. Set NEXT_PUBLIC_APPWRITE_* variables in .env.local."
    );
  }
  return await databases.createDocument<ProjectDoc>(
    appwriteEnv.databaseId!,
    appwriteEnv.projectsCollectionId!,
    ID.unique(),
    input
  );
}

export async function updateProject(id: string, input: Partial<ProjectInput>) {
  if (!isAppwriteConfigured) {
    throw new Error(
      "Appwrite is not configured. Set NEXT_PUBLIC_APPWRITE_* variables in .env.local."
    );
  }
  return await databases.updateDocument<ProjectDoc>(
    appwriteEnv.databaseId!,
    appwriteEnv.projectsCollectionId!,
    id,
    input
  );
}

export async function deleteProject(id: string) {
  if (!isAppwriteConfigured) {
    throw new Error(
      "Appwrite is not configured. Set NEXT_PUBLIC_APPWRITE_* variables in .env.local."
    );
  }
  return await databases.deleteDocument(
    appwriteEnv.databaseId!,
    appwriteEnv.projectsCollectionId!,
    id
  );
}

