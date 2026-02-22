import { BlogEditorProvider } from "../../context/BlogEditorContext";
import { useEditor } from "../../hooks/blog/useEditor";
import Toolbar   from "./BlogEditor.Toolbar";
import FormatBar from "./BlogEditor.FormatBar";
import Title     from "./BlogEditor.Title";
import TagInput  from "./BlogEditor.TagInput";
import Content   from "./BlogEditor.Content";
import Sidebar   from "./BlogEditor.Sidebar";

const BlogEditorLayout = () => {
  const { preview } = useEditor();

  return (
    <div className="mt-15">
      <Toolbar />

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 flex flex-col overflow-hidden">
          {!preview && <FormatBar />}

          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto px-16 py-12">
              <Title />
              <TagInput />
              <Content />
            </div>
          </div>
        </main>

        <Sidebar />
      </div>
    </div>
  );
};


const BlogEditor = () => (
  <BlogEditorProvider>
    <BlogEditorLayout />
  </BlogEditorProvider>
);

// Compound component exports
BlogEditor.Provider  = BlogEditorProvider;
BlogEditor.Toolbar   = Toolbar;
BlogEditor.FormatBar = FormatBar;
BlogEditor.Title     = Title;
BlogEditor.TagInput  = TagInput;
BlogEditor.Content   = Content;
BlogEditor.Sidebar   = Sidebar;

export default BlogEditor;