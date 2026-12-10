import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon, Mail, Phone, Search, SendHorizontal, Smile } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

import { Demo, Section } from "./kit"

const countries = ["India", "United Arab Emirates", "United Kingdom", "United States", "Singapore", "Australia", "Saudi Arabia"]

export function Forms() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [tone, setTone] = React.useState([60])
  const [email, setEmail] = React.useState("store@")
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email)

  return (
    <Section
      id="forms"
      title="Forms"
      description="Stock shadcn form controls in the BoardUI colour palette."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Demo id="input" title="Input & field" bare>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="store">Store name</FieldLabel>
              <Input id="store" placeholder="Golden Tree" />
              <FieldDescription>Shown to customers in every chat.</FieldDescription>
            </Field>
            <Field data-invalid={invalid}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Mail />
                </InputGroupAddon>
                <InputGroupInput
                  id="email"
                  value={email}
                  aria-invalid={invalid}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@yourstore.com"
                />
              </InputGroup>
              {invalid ? (
                <FieldError>Enter a valid email address.</FieldError>
              ) : (
                <FieldDescription>We'll send a 6-digit code to your email.</FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="disabled">Disabled</FieldLabel>
              <Input id="disabled" disabled value="Workspace ID · sp_83jd92" readOnly />
            </Field>
          </FieldGroup>
        </Demo>

        <Demo id="input-group" title="Input group" bare>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="phone">WhatsApp number</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Phone />
                  <InputGroupText>+91</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput id="phone" placeholder="98765 43210" />
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor="search">Search</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Search />
                </InputGroupAddon>
                <InputGroupInput id="search" placeholder="Search conversations" />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>⌘K</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor="reply">Composer</FieldLabel>
              <InputGroup>
                <InputGroupTextarea id="reply" placeholder="Type a reply… use / for saved replies" />
                <InputGroupAddon align="block-end">
                  <InputGroupButton size="icon-xs" variant="ghost" aria-label="Emoji">
                    <Smile />
                  </InputGroupButton>
                  <InputGroupButton size="xs" variant="default" className="ml-auto">
                    Send <SendHorizontal />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </FieldGroup>
        </Demo>

        <Demo id="select" title="Select, native select & combobox" bare>
          <FieldGroup>
            <Field>
              <FieldLabel>Language</FieldLabel>
              <Select defaultValue="en">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pick a language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Reply language</SelectLabel>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">Hindi</SelectItem>
                    <SelectItem value="ar">Arabic</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="tz">Timezone (native)</FieldLabel>
              <NativeSelect id="tz" defaultValue="ist">
                <NativeSelectOption value="ist">Asia/Kolkata (IST)</NativeSelectOption>
                <NativeSelectOption value="gst">Asia/Dubai (GST)</NativeSelectOption>
                <NativeSelectOption value="bst">Europe/London (BST)</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field>
              <FieldLabel>Country (search)</FieldLabel>
              <Combobox items={countries}>
                <ComboboxInput placeholder="Search country" />
                <ComboboxContent>
                  <ComboboxEmpty>No country found.</ComboboxEmpty>
                  <ComboboxList>
                    {(item: string) => (
                      <ComboboxItem key={item} value={item}>
                        {item}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </FieldGroup>
        </Demo>

        <Demo id="choice" title="Checkbox, radio, switch" bare>
          <FieldGroup>
            <FieldSet>
              <FieldLegend variant="label">Notify me about</FieldLegend>
              <Field orientation="horizontal">
                <Checkbox id="n1" defaultChecked />
                <FieldLabel htmlFor="n1" className="font-normal">New conversations</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="n2" />
                <FieldLabel htmlFor="n2" className="font-normal">Handoff to a human</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="n3" disabled />
                <FieldLabel htmlFor="n3" className="font-normal">Weekly report (Pro)</FieldLabel>
              </Field>
            </FieldSet>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend variant="label">When the AI is unsure</FieldLegend>
              <RadioGroup defaultValue="handoff">
                <Field orientation="horizontal">
                  <RadioGroupItem value="handoff" id="r1" />
                  <FieldLabel htmlFor="r1" className="font-normal">Hand off to my team</FieldLabel>
                </Field>
                <Field orientation="horizontal">
                  <RadioGroupItem value="ask" id="r2" />
                  <FieldLabel htmlFor="r2" className="font-normal">Ask a clarifying question</FieldLabel>
                </Field>
              </RadioGroup>
            </FieldSet>
            <FieldSeparator />
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="ai">AI agent replies</FieldLabel>
                <FieldDescription>Answer customers automatically, day and night.</FieldDescription>
              </FieldContent>
              <Switch id="ai" defaultChecked />
            </Field>
          </FieldGroup>
        </Demo>

        <Demo id="textarea-slider" title="Textarea & slider" bare>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="persona">Agent instructions</FieldLabel>
              <Textarea id="persona" placeholder="You are a friendly assistant for an Indian skincare brand…" />
            </Field>
            <Field>
              <div className="flex items-center justify-between">
                <Label>Tone · {tone[0] < 40 ? "Formal" : tone[0] > 70 ? "Playful" : "Friendly"}</Label>
                <span className="font-mono text-xs text-muted-foreground">{tone[0]}</span>
              </div>
              <Slider value={tone} onValueChange={setTone} max={100} step={1} />
            </Field>
          </FieldGroup>
        </Demo>

        <Demo id="otp-date" title="OTP & date picker" bare>
          <FieldGroup>
            <Field>
              <FieldLabel>Verification code</FieldLabel>
              <InputOTP maxLength={6}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
              <FieldDescription>Sent to name@yourstore.com</FieldDescription>
            </Field>
            <Field>
              <FieldLabel>Send broadcast on</FieldLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start font-normal">
                    <CalendarIcon data-icon="inline-start" />
                    {date ? format(date, "EEE, d MMM yyyy") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={date} onSelect={setDate} />
                </PopoverContent>
              </Popover>
            </Field>
          </FieldGroup>
        </Demo>
      </div>
    </Section>
  )
}
