// components/DeleteButton.tsx - Reusable Delete Component
"use client";

import { useState } from "react";
import { 
    Button, 
    Dialog, 
    DialogActions, 
    DialogContent, 
    DialogTitle, 
    DialogContentText,
    CircularProgress 
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface DeleteButtonProps {
    itemId: number;
    itemType: "project" | "task";
    onSuccess?: () => void;
    buttonText?: string;
    variant?: "text" | "outlined" | "contained";
    size?: "small" | "medium" | "large";
}

export default function DeleteButton({ 
    itemId, 
    itemType, 
    onSuccess, 
    buttonText = "Delete",
    variant = "outlined",
    size = "small"
}: DeleteButtonProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        setLoading(true);
        try {
            const endpoint = itemType === "project" 
                ? `http://localhost:5015/api/projects/${itemId}`
                : `http://localhost:5015/api/tasks/${itemId}`;
            
            const response = await fetch(endpoint, { 
                method: "DELETE" 
            });
            
            if (response.ok) {
                if (onSuccess) onSuccess();
            }
        } catch (error) {
            console.error("Delete error:", error);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    return (
        <>
            <Button
                variant={variant}
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => setOpen(true)}
                disabled={loading}
                size={size}
            >
                {loading ? <CircularProgress size={20} /> : buttonText}
            </Button>

            <Dialog open={open} onClose={() => !loading && setOpen(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this {itemType}? 
                        {itemType === "project" ? " All associated tasks will also be deleted." : ""}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} disabled={loading}>
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleDelete} 
                        color="error" 
                        variant="contained"
                        disabled={loading}
                        startIcon={loading ? <CircularProgress size={16} /> : null}
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
