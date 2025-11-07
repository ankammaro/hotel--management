import Layout from "@/components/Layout";
import { useState } from "react";
import { Bell, Lock, Palette, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"general" | "security" | "preferences">(
    "general"
  );
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    pushNotifications: false,
    theme: "light",
    language: "english",
  });

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <Layout>
      <div className="p-6 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>

        {/* Settings Container */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg overflow-hidden sticky top-6">
              <nav className="divide-y divide-border">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`w-full text-left px-4 py-3 transition-colors duration-200 ${
                    activeTab === "general"
                      ? "bg-primary-50 text-primary-600 border-l-4 border-primary-600"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">General</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab("security")}
                  className={`w-full text-left px-4 py-3 transition-colors duration-200 ${
                    activeTab === "security"
                      ? "bg-primary-50 text-primary-600 border-l-4 border-primary-600"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5" />
                    <span className="font-medium">Security</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab("preferences")}
                  className={`w-full text-left px-4 py-3 transition-colors duration-200 ${
                    activeTab === "preferences"
                      ? "bg-primary-50 text-primary-600 border-l-4 border-primary-600"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5" />
                    <span className="font-medium">Preferences</span>
                  </div>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* General Tab */}
            {activeTab === "general" && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  General Settings
                </h2>

                <div className="space-y-6">
                  {/* Profile Info */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Profile Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={user?.firstName}
                            disabled
                            className="flex-1 px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
                          />
                          <input
                            type="text"
                            value={user?.lastName}
                            disabled
                            className="flex-1 px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={user?.email}
                          disabled
                          className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Account Type
                        </label>
                        <input
                          type="text"
                          value={user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : ""}
                          disabled
                          className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground capitalize"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Member Since
                        </label>
                        <input
                          type="text"
                          value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : ""}
                          disabled
                          className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Security Settings
                </h2>

                <div className="space-y-6">
                  {/* Password */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Password
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Update your password regularly to keep your account secure
                    </p>
                    <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium">
                      Change Password
                    </button>
                  </div>

                  {/* Two-Factor Authentication */}
                  <div className="pt-6 border-t border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Two-Factor Authentication
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Add an extra layer of security to your account
                    </p>
                    <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium">
                      Enable 2FA
                    </button>
                  </div>

                  {/* Active Sessions */}
                  <div className="pt-6 border-t border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Active Sessions
                    </h3>
                    <div className="bg-muted/30 border border-border rounded-lg p-4">
                      <p className="text-foreground font-medium mb-2">
                        Current Session
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Browser: Chrome on macOS
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Location: New York, USA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === "preferences" && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Preferences
                </h2>

                <div className="space-y-6">
                  {/* Notifications */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Notifications
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">
                            Email Notifications
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Receive booking confirmations and updates via email
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={preferences.emailNotifications}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              emailNotifications: e.target.checked,
                            })
                          }
                          className="w-5 h-5 cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div>
                          <p className="font-medium text-foreground">
                            Push Notifications
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Receive real-time notifications on your devices
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={preferences.pushNotifications}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              pushNotifications: e.target.checked,
                            })
                          }
                          className="w-5 h-5 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Display */}
                  <div className="pt-6 border-t border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Display
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Theme
                        </label>
                        <select
                          value={preferences.theme}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              theme: e.target.value,
                            })
                          }
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="auto">Auto</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Language
                        </label>
                        <select
                          value={preferences.language}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              language: e.target.value,
                            })
                          }
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
                        >
                          <option value="english">English</option>
                          <option value="spanish">Spanish</option>
                          <option value="french">French</option>
                          <option value="german">German</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="pt-6 border-t border-border">
                    <h3 className="text-lg font-semibold text-red-600 mb-4">
                      Danger Zone
                    </h3>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
