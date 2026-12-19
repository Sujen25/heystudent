"use client";

import { useState, type FormEvent } from "react";
import { Show, SignUpButton } from "@clerk/nextjs";
import {
  ArrowRight,
  GraduationCap,
  ListFilter,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const initialStudents = [
  { id: "1", initials: "AM", name: "Ava Martinez", guardian: "Maria Martinez" },
  { id: "2", initials: "JL", name: "James Liu", guardian: "Daniel Liu" },
  { id: "3", initials: "NP", name: "Nora Patel", guardian: "Priya Patel" },
];

export default function Home() {
  const [students, setStudents] = useState(initialStudents);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [guardian, setGuardian] = useState("");

  function handleAdd(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const initials = trimmed
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
    setStudents((current) => [
      ...current,
      { id: crypto.randomUUID(), initials, name: trimmed, guardian: guardian.trim() || "Not provided" },
    ]);
    setName("");
    setGuardian("");
    setOpen(false);
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] overflow-hidden">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
        <div className="flex flex-col items-start gap-7">
          <Badge variant="secondary" className="gap-2 px-3 py-1">
            <GraduationCap />
            Student management, simplified
          </Badge>

          <div className="flex flex-col gap-5">
            <h1 className="max-w-3xl text-5xl leading-[0.98] font-semibold tracking-tight md:text-7xl">
              Every student,
              <span className="block text-muted-foreground">one clear list.</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              Add new profiles, keep guardian details close, and manage your
              student records without the busywork.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Show when="signed-out">
              <SignUpButton>
                <Button size="lg" className="gap-2">
                  Get started
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </SignUpButton>
            </Show>
          </div>
        </div>

        <Card className="relative mx-auto w-full max-w-[560px] shadow-[0_24px_80px_-32px_rgba(0,0,0,0.35)]">
          <CardHeader className="gap-4 border-b">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <CardTitle className="text-xl">Student directory</CardTitle>
                <CardDescription></CardDescription>
              </div>
              <Badge variant="outline" className="gap-1">
                <Users />
                {students.length} active
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-9 items-center gap-2 rounded-lg border px-3 text-sm text-muted-foreground">
                <ListFilter />
                All students
              </div>
              <Button size="sm" onClick={() => setOpen(true)}>
                <Plus data-icon="inline-start" />
                Add student
              </Button>
            </div>

            <div className="flex flex-col">
              {students.map((student, index) => (
                <div key={student.id}>
                  {index > 0 && <Separator />}
                  <div className="flex items-center gap-3 py-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                      {student.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{student.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        Guardian: {student.guardian}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" aria-label={`Delete ${student.name}`}
                      onClick={() =>
                        setStudents((current) => current.filter((s) => s.id !== student.id))
                      }
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="features" className="border-t bg-muted/30">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-12 md:grid-cols-3 md:px-10">
          {[
            {
              icon: <Plus />,
              title: "Add in seconds",
              copy: "Create complete student profiles with guardian details in one simple form.",
            },
            {
              icon: <Users />,
              title: "View at a glance",
              copy: "Keep names and important information organized in a clear, readable directory.",
            },
            {
              icon: <Trash2 />,
              title: "Clean up easily",
              copy: "Remove outdated records quickly as student rosters change.",
            },
          ].map((feature) => (
            <Card key={feature.title} size="sm" className="bg-background">
              <CardHeader>
                <div className="mb-2 text-muted-foreground">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.copy}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form onSubmit={handleAdd} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>Add student</DialogTitle>
              <DialogDescription>Enter the student and guardian details.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Label htmlFor="student-name">Student name</Label>
              <Input id="student-name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="guardian-name">Guardian name</Label>
              <Input id="guardian-name" value={guardian} onChange={(e) => setGuardian(e.target.value)} />
            </div>
            <DialogFooter>
              <Button type="submit">Add student</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
