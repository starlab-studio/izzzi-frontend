"use client";

import * as React from "react";
import { Pencil, Trash2, Check, X } from "lucide-react";
import { Input } from "./input";
import { cn } from "@/lib/utils";

export interface Column<T> {
  key: keyof T;
  label: string;
  width?: string;
  editable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  onEdit?: (row: T, index: number) => void;
  onDelete?: (row: T, index: number) => void;
  onEditClick?: (row: T, index: number) => void;
  className?: string;
  showActions?: boolean;
  editableRows?: boolean;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  onEdit,
  onDelete,
  onEditClick,
  className,
  showActions = true,
  editableRows = true,
}: TableProps<T>) {
  const [editingIndex, setEditingIndex] = React.useState<number | null>(null);
  const [editedData, setEditedData] = React.useState<T | null>(null);

  const handleEditClick = (row: T, index: number) => {
    if (onEditClick) {
      onEditClick(row, index);
      return;
    }
    setEditingIndex(index);
    setEditedData({ ...row });
  };

  const handleSaveClick = (index: number) => {
    if (editedData && onEdit) {
      onEdit(editedData, index);
    }
    setEditingIndex(null);
    setEditedData(null);
  };

  const handleCancelClick = () => {
    setEditingIndex(null);
    setEditedData(null);
  };

  const handleInputChange = (key: keyof T, value: any) => {
    if (editedData) {
      setEditedData({ ...editedData, [key]: value });
    }
  };

  const handleDeleteClick = (row: T, index: number) => {
    if (onDelete) {
      onDelete(row, index);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="hidden md:block overflow-x-auto rounded-lg border border-input-normal">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-background-muted border-b border-input-normal">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className="px-3 lg:px-4 py-3 text-left font-title text-xs lg:text-sm text-quaternary-light"
                  style={{ width: column.width || 'auto' }}
                >
                  {column.label}
                </th>
              ))}
              {showActions && (
                <th 
                  className="px-3 lg:px-4 py-3 text-left font-title text-xs lg:text-sm text-quaternary-light"
                  style={{ width: '120px' }}
                >
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => {
              const isEditing = editingIndex === rowIndex;

              return (
                <tr
                  key={rowIndex}
                  className={cn(
                    "hover:bg-gray-50 transition-colors border-b border-input-normal last:border-b-0",
                    rowIndex % 2 !== 0 ? "bg-background-muted" : "bg-white"
                  )}
                >
                  {columns.map((column) => {
                    const value = row[column.key];
                    const isEditableColumn =
                      column.editable !== false && editableRows;

                    return (
                      <td
                        key={String(column.key)}
                        className="px-3 lg:px-4 py-3 font-content text-xs lg:text-sm text-content"
                      >
                        {isEditing && isEditableColumn ? (
                          <Input
                            type="text"
                            value={
                              editedData
                                ? String(editedData[column.key] || "")
                                : String(value || "")
                            }
                            onChange={(e) =>
                              handleInputChange(column.key, e.target.value)
                            }
                            className="w-full"
                          />
                        ) : column.render ? (
                          column.render(value, row)
                        ) : (
                          <span className="break-words">{String(value || "")}</span>
                        )}
                      </td>
                    );
                  })}
                  {showActions && (
                    <td className="px-3 lg:px-4 py-3">
                      <div className="flex items-center gap-1 lg:gap-2">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => handleSaveClick(rowIndex)}
                              className="p-1.5 rounded-md hover:bg-green-100 text-green-600 transition-colors"
                              title="Enregistrer"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={handleCancelClick}
                              className="p-1.5 rounded-md hover:bg-gray-100 text-gray-600 transition-colors"
                              title="Annuler"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            {(onEditClick || editableRows) && (
                              <button
                                onClick={() => handleEditClick(row, rowIndex)}
                                className="p-1.5 rounded-md hover:bg-primary-dark/10 transition-colors"
                                title="Modifier"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                            )}
                            {onDelete && (
                              <button
                                onClick={() => handleDeleteClick(row, rowIndex)}
                                className="p-1.5 rounded-md hover:bg-primary-dark/20 transition-colors"
                                title="Supprimer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
        {data.length === 0 && (
          <div className="text-center py-8 text-gray-500 font-content text-sm">
            Aucune donnée disponible
          </div>
        )}
      </div>

      <div className="md:hidden space-y-4">
        {data.map((row, rowIndex) => {
          const isEditing = editingIndex === rowIndex;

          return (
            <div
              key={rowIndex}
              className="bg-white border border-input-normal rounded-lg p-4 space-y-3"
            >
              {columns.map((column) => {
                const value = row[column.key];
                const isEditableColumn =
                  column.editable !== false && editableRows;

                return (
                  <div key={String(column.key)} className="flex flex-col gap-1">
                    <span className="font-title text-xs text-quaternary-light">
                      {column.label}
                    </span>
                    {isEditing && isEditableColumn ? (
                      <Input
                        type="text"
                        value={
                          editedData
                            ? String(editedData[column.key] || "")
                            : String(value || "")
                        }
                        onChange={(e) =>
                          handleInputChange(column.key, e.target.value)
                        }
                        className="w-full"
                      />
                    ) : column.render ? (
                      <div className="font-content text-sm text-content">
                        {column.render(value, row)}
                      </div>
                    ) : (
                      <span className="font-content text-sm text-content break-words">
                        {String(value || "")}
                      </span>
                    )}
                  </div>
                );
              })}
              
              {/* Actions for mobile */}
              {showActions && (
                <div className="flex items-center gap-2 pt-2 border-t border-input-normal">
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => handleSaveClick(rowIndex)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        <span className="font-content text-sm">Enregistrer</span>
                      </button>
                      <button
                        onClick={handleCancelClick}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        <span className="font-content text-sm">Annuler</span>
                      </button>
                    </>
                  ) : (
                    <>
                      {(onEditClick || editableRows) && (
                        <button
                          onClick={() => handleEditClick(row, rowIndex)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary-dark/10 text-content hover:bg-primary-dark/20 transition-colors"
                          title="Modifier"
                        >
                          <Pencil className="w-4 h-4" />
                          <span className="font-content text-sm">Modifier</span>
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => handleDeleteClick(row, rowIndex)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span className="font-content text-sm">Supprimer</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {data.length === 0 && (
          <div className="text-center py-8 text-gray-500 font-content text-sm bg-white border border-input-normal rounded-lg">
            Aucune donnée disponible
          </div>
        )}
      </div>
    </div>
  );
}
