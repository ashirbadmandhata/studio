import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { employees } from "@/lib/placeholder-data";
import { Save } from "lucide-react";

// Assuming a logged-in employee with ID 'emp1'
const currentEmployee = employees[1];

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={currentEmployee.avatar} />
          <AvatarFallback>{currentEmployee.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold font-headline">{currentEmployee.name}</h1>
          <p className="text-muted-foreground">{currentEmployee.position} - {currentEmployee.department}</p>
        </div>
      </div>
      <Separator />

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your personal details here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue={currentEmployee.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue={currentEmployee.email} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Home Address</Label>
              <Input id="address" defaultValue="1234 Main St, Anytown, USA" />
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button>
              <Save className="mr-2 h-4 w-4"/>
              Save Changes
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bank Details</CardTitle>
            <CardDescription>Your salary will be deposited here. Keep it up to date.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="bank-name">Bank Name</Label>
              <Input id="bank-name" defaultValue="Global Trust Bank" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="account-holder">Account Holder Name</Label>
              <Input id="account-holder" defaultValue={currentEmployee.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="account-number">Account Number</Label>
              <Input id="account-number" defaultValue="**** **** **** 1234" />
            </div>
          </CardContent>
           <CardFooter className="border-t px-6 py-4">
            <Button>
               <Save className="mr-2 h-4 w-4"/>
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
