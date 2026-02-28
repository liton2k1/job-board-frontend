// app/my-account/page.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Plus } from "lucide-react";

export default function MyAccountPage() {
    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            <h1 className="text-2xl font-semibold mb-8">My Account</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Personal Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Personal Information</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <div className="flex justify-center">
                            <Avatar className="h-20 w-20">
                                <AvatarFallback className="text-lg font-medium">
                                    MJ
                                </AvatarFallback>
                            </Avatar>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Name</label>
                            <Input value="Mitchel Jack" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input value="jackydude@gmail.com" disabled />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Interests</label>
                            <Input value="Travel, Music, Technology" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">About Me</label>
                            <Textarea placeholder="Tell us about yourself and your learning goals..." />
                        </div>

                        <Button className="w-full">
                            Save Changes
                        </Button>
                    </CardContent>
                </Card>

                {/* Class Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Class Information</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        {/* Credits */}
                        <Card>
                            <CardContent className="flex items-center justify-between py-4">
                                <div className="flex items-center gap-3">
                                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                                      <p className="text-sm text-muted-foreground">Available Credits</p>
                                </div>
                                <p className="text-2xl font-semibold">0</p>
                            </CardContent>
                        </Card>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            <Card>
                                <CardContent className="py-4 text-center">
                                    <p className="text-sm text-muted-foreground">
                                        Total Classes Taken
                                    </p>
                                    <p className="text-xl font-semibold">12</p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardContent className="py-4 text-center">
                                    <p className="text-sm text-muted-foreground">
                                        Upcoming Classes
                                    </p>
                                    <p className="text-xl font-semibold">2</p>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Recent Activity */}
                        <div>
                            <h3 className="text-sm font-medium mb-3">Recent Activity</h3>
                            <Separator className="mb-3" />

                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <Badge variant="outline">Completed</Badge>
                                    <div>
                                        <p>Completed A1 Lesson 1</p>
                                        <p className="text-muted-foreground">Jan 28, 2026</p>
                                    </div>
                                </li>

                                <li className="flex items-start gap-2">
                                    <Badge variant="secondary">Booked</Badge>
                                    <div>
                                        <p>Booked class with John Smith</p>
                                        <p className="text-muted-foreground">Jan 27, 2026</p>
                                    </div>
                                </li>

                                <li className="flex items-start gap-2">
                                    <Badge variant="outline">Completed</Badge>
                                    <div>
                                        <p>Completed A0 Lesson 2</p>
                                        <p className="text-muted-foreground">Jan 25, 2026</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
