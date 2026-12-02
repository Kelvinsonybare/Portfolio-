import type { Project } from "@/lib/types";
import { payedge } from "./payedge";
import { nigeriaEmergencyAlert } from "./nigeria-emergency-alert";
import { corporateWebsites } from "./corporate-websites";

/**
 * To add a project: copy one of the files in this folder, edit it, and add it
 * to this array. Set `published: false` to keep a draft off the site.
 */
export const allProjects: Project[] = [payedge, nigeriaEmergencyAlert, corporateWebsites];
