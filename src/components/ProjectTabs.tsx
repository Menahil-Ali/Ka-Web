"use client";

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';

interface Project {
  title: string;
  client: string;
  description: string;
  image?: string;
}

interface Category {
  id: string;
  title: string;
  icon?: React.ReactNode; // Made icon optional
  projects: Project[];
}

interface ProjectTabsProps {
  categories: Category[];
}

const ProjectTabs: React.FC<ProjectTabsProps> = ({ categories }) => {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  return (
    <div className="w-full">
      <Tabs 
        defaultValue={categories[0].id} 
        className="w-full"
        onValueChange={setActiveTab}
      >
        <div className="mb-8 border-b flex justify-center overflow-x-auto hide-scrollbar">
          <TabsList className="h-auto p-0 bg-transparent">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className={cn(
                  "px-6 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:font-semibold",
                  activeTab === category.id ? "border-b-2 border-primary" : "border-b-2 border-transparent"
                )}
              >
                {category.title}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {categories.map((category) => (
          <TabsContent key={category.id} value={category.id} className="pt-4">
            {/* Removed the heading with category title as requested */}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 px-4 md:px-6 lg:px-8">
              {category.projects.map((project, index) => (
                <div 
                  key={index} 
                  className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-all"
                >
                  {project.image && (
                    <div className="mb-4 h-48 overflow-hidden rounded-md">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-primary mb-2">Client: {project.client}</p>
                  <p className="text-sm text-foreground/70">{project.description}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ProjectTabs;
