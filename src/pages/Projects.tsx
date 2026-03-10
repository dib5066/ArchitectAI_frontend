import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import type { Project } from "../types";
import {
  ArrowBigDownDashIcon,
  EyeIcon,
  EyeOffIcon,
  FullscreenIcon,
  LaptopIcon,
  Loader2Icon,
  MessageSquareIcon,
  SaveIcon,
  SmartphoneIcon,
  TabletIcon,
  XIcon,
} from "lucide-react";
import {
  dummyConversations,
  dummyProjects,
  dummyVersion,
} from "../assets/assets";
import Sidebar from "../components/Sidebar";
import ProjectPreview, {
  type ProjectPreviewReference,
} from "../components/ProjectPreview";

const Projects = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(true);
  const [device, setDevice] = useState<"desktop" | "phone" | "tablet">(
    "desktop",
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const previewRef = useRef<ProjectPreviewReference>(null);

  const fetchProjectData = async () => {
    // fetch project data from backend using projectId
    const projects = dummyProjects.find((project) => project.id === projectId);
    setTimeout(() => {
      if (projects) {
        setProject({
          ...projects,
          conversation: dummyConversations,
          versions: dummyVersion,
        });
        setLoading(false);

        setIsGenerating(projects.current_code ? false : true);
      }
    }, 2000);
  };

  useEffect(() => {
    fetchProjectData();
  }, []);

  const saveProject = async () => {};
  // download coe - index.html
  const downloadCode = async () => {
    const code = previewRef.current?.getcode() || project?.current_code;
    if (!code) {
      if (isGenerating) {
        return;
      }
      return;
    }
    const element = document.createElement("a");
    const file = new Blob([code], { type: "text/html" });
    element.href = URL.createObjectURL(file);
    element.download = "index.html";
    document.body.appendChild(element);
    element.click();
  };

  const togglePublish = async () => {};

  if (loading) {
    return (
      <>
        <div className="flex items-center justify-center h-[80vh]">
          <Loader2Icon className="animate-spin size-8 text-violet-200" />
        </div>
      </>
    );
  }
  return project ? (
    <>
      <div className="flex flex-col h-screen w-full bg-gray-900 text-white">
        {/* builder navbar */}
        <div className="flex max-sm:flex-col sm:items-center gap-4 px-4 py-2 no-scrollbar">
          {/* left */}
          <div className="flex items-center gap-2 sm:min-w-96 text-nowrap">
            <img
              src="/favicon.svg"
              alt="logo"
              className="h-6 cursor-pointer"
              onClick={() => navigate("/")}
            />
            <div className="max-w-64 sm:max-w-xs">
              <p className="text-medium capitalize truncate text-sm">
                {project.name}
              </p>
              <p className="text-xs text-gray-400 -mt-0.5">
                Previewing last saved version
              </p>
            </div>
            <div className="sm:hidden flex-1 flex justify-end">
              {isMenuOpen ? (
                <MessageSquareIcon
                  className="size-6 cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                />
              ) : (
                <XIcon
                  className="size-6 cursor-pointer"
                  onClick={() => setIsMenuOpen(true)}
                />
              )}
            </div>
          </div>
          {/* mid */}
          <div className="hidden sm:flex gap-2 bg-gray-950 p-1.5 rounded-md">
            <SmartphoneIcon
              className={`size-6 cursor-pointer p-1 rounded ${device === "phone" ? "bg-gray-700" : ""}`}
              onClick={() => setDevice("phone")}
            />
            <TabletIcon
              className={`size-6 cursor-pointer p-1 rounded ${device === "tablet" ? "bg-gray-700" : ""}`}
              onClick={() => setDevice("tablet")}
            />
            <LaptopIcon
              className={`size-6 cursor-pointer p-1 rounded ${device === "desktop" ? "bg-gray-700" : ""}`}
              onClick={() => setDevice("desktop")}
            />
          </div>
          {/* right */}
          <div className="flex items-center justify-end gap-3 flex-1 text-xs sm:text-sm">
            <button
              disabled={isSaving}
              className="max-sm:hidden bg-gray-800 hover:bg-gray-700
text-white px-3.5 py-1 flex items-center gap-2 rounded sm:rounded-sm transition-colors border border-gray-700"
              onClick={saveProject}
            >
              {isSaving ? (
                <Loader2Icon size={16} className="animate-spin" />
              ) : (
                <SaveIcon size={16} />
              )}
              Save
            </button>
            <Link
              target="_blank"
              to={`/preview/${projectId}`}
              className="flex items-center gap-2 px-4 py-1 rounded sm:rounded-sm border border-gray-700 hover:border-gray-500 transition-colors"
            >
              <FullscreenIcon size={16} /> Preview
            </Link>
            <button
              className="bg-linear-to-br from-blue-700 to-blue-600
hover:from-blue-600 hover:to-blue-500 text-white px-3.5 py-1 flex items-center gap-2 rounded sm:rounded-sm transition-colors"
              onClick={downloadCode}
            >
              <ArrowBigDownDashIcon size={16} />
              Download
            </button>
            <button
              className="bg-linear-to-br from-indigo-700 to-indigo-600
hover:from-indigo-600 hover:to-indigo-500 text-white px-3.5 py-1 flex items-center gap-2 rounded sm:rounded-sm transition-colors"
              onClick={togglePublish}
            >
              {project.isPublished ? (
                <EyeOffIcon size={16} />
              ) : (
                <EyeIcon size={16} />
              )}
              {project.isPublished ? "Publish" : "Unpublish"}
            </button>
          </div>
        </div>
        {/* content in 2 columns */}
        <div className="flex-1 flex overflow-auto">
          {/* left-sidebar */}
          <Sidebar
            isMenuOpen={isMenuOpen}
            project={project}
            setProject={(p) => setProject(p)}
            isGenerating={isGenerating}
            setIsGenerating={(p) => setIsGenerating(p)}
          />
          {/* project preview */}
          <div className="flex-1 p-2 pl-0">
            <ProjectPreview
              ref={previewRef}
              project={project}
              isGenerating={isGenerating}
              device={device}
            />
          </div>
        </div>
      </div>
    </>
  ) : (
    <>
      <div className="flex items-center justify-center h-screen">
        <p className="text-2xl font-medium text-gray-200">
          Unable to load project!
        </p>
      </div>
    </>
  );
};

export default Projects;
