"use client";
import React, { useState } from "react";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { Upload, Database, FileVideo, FileImage, ShieldCheck, Activity } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { useAuth } from "@/context/AuthContext";
import { registerAsset, fetchAssets } from "@/lib/api";

interface ExtendedFile extends File {
  preview: string;
}

export default function Registry() {
  const { user } = useAuth();
  const [files, setFiles] = React.useState<ExtendedFile[]>([]);
  const [isUploading, setIsUploading] = React.useState(false);
  const [status, setStatus] = React.useState<string | null>(null);
  const [assets, setAssets] = React.useState<any[]>([]);
  const [loadingAssets, setLoadingAssets] = React.useState(true);

  const loadAssets = React.useCallback(async () => {
    if (!user) return;
    try {
      setLoadingAssets(true);
      const data = await fetchAssets(user.uid);
      setAssets(data.assets);
    } catch (err) {
      console.error("Failed to load assets", err);
    } finally {
      setLoadingAssets(false);
    }
  }, [user]);

  React.useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const onDrop = React.useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    })));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false
  });

  const handleUpload = async () => {
    if (files.length === 0 || !user) return;
    
    setIsUploading(true);
    setStatus("INITIALIZING_SECURE_UPLOAD...");

    try {
      const formData = new FormData();
      formData.append("file", files[0]);
      formData.append("org_id", user.uid);
      formData.append("org_name", user.displayName || "Sports Organization");
      formData.append("asset_name", files[0].name.split('.')[0]);
      formData.append("sport", "General");
      formData.append("event", "Manual Upload");

      setStatus("GENERATING_FINGERPRINTS...");
      const result = await registerAsset(formData);
      
      setStatus(`SUCCESS: ASSET_ID_${result.asset_id.slice(0, 8)}`);
      setTimeout(() => setStatus(null), 5000);
      setFiles([]);
      loadAssets(); // Refresh list
    } catch (error: any) {
      setStatus(`ERROR: ${error.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tighter uppercase flex items-center gap-2 text-glow">
          <Database className="w-8 h-8 text-primary" />
          Asset Registry
        </h2>
        <p className="text-primary/60 text-xs">
          Securely register official media assets to the blockchain-backed protection layer.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <TerminalWindow title="secure_upload_port.sys">
          <div 
            {...getRootProps()} 
            className={`
              h-64 border-2 border-dashed flex flex-col items-center justify-center gap-4 transition-colors cursor-pointer
              ${isDragActive ? "bg-primary/20 border-primary" : "border-primary/30 hover:border-primary/60 hover:bg-primary/5"}
            `}
          >
            <input {...getInputProps()} />
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-tight">Drop master files here</p>
              <p className="text-[10px] text-primary/50 uppercase">MP4, MOV, JPG, PNG (Max 500MB)</p>
            </div>
          </div>

          {files.length > 0 && (
            <div className="mt-6 space-y-3">
              <p className="text-[10px] font-bold text-primary/70 uppercase">Queue for Registration:</p>
              {files.map((file, i) => (
                <div key={i} className="p-3 border border-primary/20 bg-primary/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {file.type.includes('video') ? <FileVideo className="w-4 h-4 text-primary" /> : <FileImage className="w-4 h-4 text-primary" />}
                    <span className="text-[10px] font-bold uppercase truncate max-w-[200px]">{file.name}</span>
                  </div>
                  <span className="text-[10px] text-primary/50">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                </div>
              ))}
              
              <button 
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full py-4 bg-primary text-black font-bold uppercase hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
              >
                {isUploading ? (
                  <>
                    <Activity className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Initialize Protection</span>
                  </>
                )}
              </button>
            </div>
          )}
        </TerminalWindow>

        {/* Existing Assets List */}
        <TerminalWindow title="registered_assets.db">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-primary/20 pb-4">
              <span className="text-[10px] font-bold uppercase">Search Filter:</span>
              <input 
                type="text" 
                placeholder="UID_SEARCH..."
                className="bg-black border border-primary/30 px-3 py-1 text-[10px] focus:outline-none focus:border-primary w-1/2"
              />
            </div>
            
            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {loadingAssets ? (
                <div className="text-[10px] text-primary/30 animate-pulse py-4">LOADING_ASSET_VAULT...</div>
              ) : assets.length > 0 ? assets.map((asset, i) => (
                <div key={asset.id} className="p-3 border border-primary/10 flex items-center justify-between hover:bg-primary/5 transition-colors cursor-pointer group">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold group-hover:text-primary transition-colors uppercase">{asset.name}</span>
                    <span className="text-[8px] text-primary/40 uppercase">UID: {asset.id.slice(0, 16)}...</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[8px] font-bold text-primary">
                      [ PROTECTED ]
                    </div>
                    <div className="text-[8px] text-primary/30">{new Date(asset.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
              )) : (
                <div className="text-[10px] text-primary/30 text-center py-8">NO_ASSETS_REGISTERED</div>
              )}
            </div>
          </div>
        </TerminalWindow>
      </div>
    </div>
  );
}
