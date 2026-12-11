import Footer from "@/components/layout/Footer";
import Navigation from "@/components/navigation/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Bell, BellOff, CheckCircle2, ClipboardList, PlusCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const NOTIFICATION_PREF_KEY = "taskNotificationsEnabled";

export default function Tasks() {
  // Internal tool - redirect non-admin users
  if (typeof window !== "undefined" && !window.location.search.includes("admin=true")) {
    window.location.href = "/";
    return null;
  }
  const utils = trpc.useUtils();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const notificationsSupported =
    typeof window !== "undefined" && "Notification" in window;

  const { data: tasks = [], isLoading } = trpc.tasks.list.useQuery();
  const createTask = trpc.tasks.create.useMutation({
    onSuccess: async () => {
      await utils.tasks.list.invalidate();
    },
  });

  const completeTask = trpc.tasks.complete.useMutation({
    onSuccess: async () => {
      await utils.tasks.list.invalidate();
    },
  });

  const updateTaskStatus = trpc.tasks.updateStatus.useMutation({
    onSuccess: async () => {
      await utils.tasks.list.invalidate();
    },
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(NOTIFICATION_PREF_KEY);
    if (saved === "true") {
      setNotificationsEnabled(true);
    }
  }, []);

  const completedTasks = useMemo(
    () => tasks.filter(task => task.status === "completed"),
    [tasks]
  );

  const inProgressTasks = useMemo(
    () => tasks.filter(task => task.status === "in_progress"),
    [tasks]
  );

  const pendingOnlyTasks = useMemo(
    () => tasks.filter(task => task.status === "pending"),
    [tasks]
  );

  const requestPermissionAndEnable = async () => {
    if (!notificationsSupported) {
      toast.error("Browser notifications are not supported on this device.");
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setNotificationsEnabled(true);
      window.localStorage.setItem(NOTIFICATION_PREF_KEY, "true");
      toast.success("Task notifications enabled.");
      return;
    }

    setNotificationsEnabled(false);
    window.localStorage.setItem(NOTIFICATION_PREF_KEY, "false");
    toast.warning("Notification permission was not granted.");
  };

  const handleNotificationToggle = async () => {
    if (notificationsEnabled) {
      setNotificationsEnabled(false);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(NOTIFICATION_PREF_KEY, "false");
      }
      toast.info("Task notifications disabled.");
      return;
    }

    if (!notificationsSupported) {
      toast.error("Browser notifications are not supported on this device.");
      return;
    }

    if (Notification.permission === "granted") {
      setNotificationsEnabled(true);
      window.localStorage.setItem(NOTIFICATION_PREF_KEY, "true");
      toast.success("Task notifications enabled.");
      return;
    }

    await requestPermissionAndEnable();
  };

  const maybeSendCompletionNotification = (taskTitle: string) => {
    if (!notificationsSupported || !notificationsEnabled) return;
    if (Notification.permission !== "granted") return;

    new Notification("Task completed", {
      body: `${taskTitle} has been marked as completed.`,
    });
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      toast.error("Please enter a task title.");
      return;
    }

    try {
      await createTask.mutateAsync({
        title: trimmedTitle,
        description: trimmedDescription || undefined,
      });

      setTitle("");
      setDescription("");
      toast.success("Task created successfully.");
    } catch (error) {
      toast.error("Failed to create task. Please try again.");
    }
  };

  const handleCompleteTask = async (taskId: number, taskTitle: string) => {
    try {
      const result = await completeTask.mutateAsync({ id: taskId });
      if (!result.success) {
        toast.error(result.message || "Failed to complete task.");
        return;
      }

      toast.success("Task marked as completed.");
      maybeSendCompletionNotification(taskTitle);
    } catch (error) {
      toast.error("Failed to complete task. Please try again.");
    }
  };

  const handleMoveToInProgress = async (taskId: number) => {
    try {
      const result = await updateTaskStatus.mutateAsync({
        id: taskId,
        status: "in_progress",
      });
      if (!result.success) {
        toast.error(result.message || "Failed to move task.");
        return;
      }
      toast.success("Task moved to in progress.");
    } catch (error) {
      toast.error("Failed to move task. Please try again.");
    }
  };

  const handleMoveToPending = async (taskId: number) => {
    try {
      const result = await updateTaskStatus.mutateAsync({
        id: taskId,
        status: "pending",
      });
      if (!result.success) {
        toast.error(result.message || "Failed to update task.");
        return;
      }
      toast.success("Task moved back to pending.");
    } catch (error) {
      toast.error("Failed to update task. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section className="py-20 bg-gradient-to-r from-[#0C3752] to-[#040F23]">
        <div className="container">
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-6">Tasks</h1>
          <p className="text-xl text-[#FAF8F5]/85 max-w-3xl">
            Track counseling, documentation, and admission steps in one place.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="p-6 border border-brand-hairline bg-brand-subtle lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Notifications</h2>
              {notificationsEnabled ? (
                <Bell className="w-5 h-5 text-accent" />
              ) : (
                <BellOff className="w-5 h-5 text-muted-foreground" />
              )}
            </div>
            <p className="text-muted-foreground mb-6">
              Get a browser alert whenever a task is completed.
            </p>
            <Button
              type="button"
              onClick={handleNotificationToggle}
              variant={notificationsEnabled ? "outline" : "default"}
              className={notificationsEnabled ? "w-full" : "w-full bg-accent hover:bg-[#0C6B6E] text-white"}
            >
              {notificationsEnabled ? "Disable Notifications" : "Enable Notifications"}
            </Button>
            {!notificationsSupported && (
              <p className="text-sm text-red-600 mt-4">
                This browser does not support Notification API.
              </p>
            )}
          </Card>

          <Card className="p-6 border border-brand-hairline bg-white shadow-sm lg:col-span-2">
            <h2 className="text-xl font-bold text-primary mb-4">Create Task</h2>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <Input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Task title"
                maxLength={180}
                required
              />
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Description (optional)"
                maxLength={1200}
                className="w-full min-h-28 px-4 py-2 border border-brand-hairline rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button
                type="submit"
                disabled={createTask.isPending}
                className="bg-accent hover:bg-[#0C6B6E] text-white"
              >
                <PlusCircle className="w-4 h-4 mr-2" />
                {createTask.isPending ? "Creating..." : "Add Task"}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="p-6 border border-brand-hairline bg-brand-subtle">
            <div className="flex items-center gap-2 mb-4">
              <ClipboardList className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-primary">Pending</h3>
            </div>
            {isLoading ? (
              <p className="text-muted-foreground">Loading tasks...</p>
            ) : pendingOnlyTasks.length === 0 ? (
              <p className="text-muted-foreground">No pending tasks yet.</p>
            ) : (
              <div className="space-y-4">
                {pendingOnlyTasks.map(task => (
                  <div key={task.id} className="p-4 rounded-lg bg-white border border-brand-hairline">
                    <p className="font-semibold text-primary">{task.title}</p>
                    {task.description && <p className="text-muted-foreground mt-1">{task.description}</p>}
                    <div className="mt-3 flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={updateTaskStatus.isPending}
                        onClick={() => handleMoveToInProgress(task.id)}
                        aria-label={`Move ${task.title} to in progress`}
                      >
                        Start Task
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        className="bg-primary hover:bg-[#040F23] text-white"
                        disabled={completeTask.isPending}
                        onClick={() => handleCompleteTask(task.id, task.title)}
                        aria-label={`Mark ${task.title} as complete`}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6 border border-brand-hairline bg-brand-subtle">
            <div className="flex items-center gap-2 mb-4">
              <ClipboardList className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-bold text-primary">In Progress</h3>
            </div>
            {isLoading ? (
              <p className="text-muted-foreground">Loading tasks...</p>
            ) : inProgressTasks.length === 0 ? (
              <p className="text-muted-foreground">No tasks in progress.</p>
            ) : (
              <div className="space-y-4">
                {inProgressTasks.map(task => (
                  <div key={task.id} className="p-4 rounded-lg bg-white border border-brand-hairline">
                    <p className="font-semibold text-primary">{task.title}</p>
                    {task.description && <p className="text-muted-foreground mt-1">{task.description}</p>}
                    <div className="mt-3 flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={updateTaskStatus.isPending}
                        onClick={() => handleMoveToPending(task.id)}
                        aria-label={`Move ${task.title} back to pending`}
                      >
                        Move to Pending
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        className="bg-accent hover:bg-[#0C6B6E] text-white"
                        disabled={completeTask.isPending}
                        onClick={() => handleCompleteTask(task.id, task.title)}
                        aria-label={`Mark ${task.title} as complete`}
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6 border border-brand-hairline bg-brand-subtle">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-bold text-primary">Completed</h3>
            </div>
            {isLoading ? (
              <p className="text-muted-foreground">Loading tasks...</p>
            ) : completedTasks.length === 0 ? (
              <p className="text-muted-foreground">No completed tasks yet.</p>
            ) : (
              <div className="space-y-4">
                {completedTasks.map(task => (
                  <div key={task.id} className="p-4 rounded-lg bg-white border border-brand-hairline">
                    <p className="font-semibold text-primary">{task.title}</p>
                    {task.description && <p className="text-muted-foreground mt-1">{task.description}</p>}
                    {task.completedAt && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Completed on {new Date(task.completedAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}