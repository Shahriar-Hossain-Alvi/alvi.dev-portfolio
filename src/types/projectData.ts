
interface ProjectDetails {
   author: string; // TODO: made this array for group projects
   description: string;
   technologiesUsed: string[];
   githubUrl?: string;
}

interface CodeLinks {
   client_side_code: string;
   server_side_code: string;
}

// Data model for card + gallery:
interface Project {
   _id: string;
   projectName: string;
   projectDetails: ProjectDetails;
   order: number;
   liveLink: string[];
   home_page_image: string; //TODO: add more images for gallery
   codeLink: CodeLinks
}

export default Project;