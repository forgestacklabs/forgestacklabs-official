# Privacy Policy — PEWAL

**Effective Date:** December 16, 2026  
**Last Updated:** December 17, 2026  
**Published By:** Forgestack Labs LLP (LLPIN: ACU-3315), Mangaluru, Karnataka, India  
**Application Scope:** PEWAL Android Application (`com.forgestacklabs.pewal`) and PEWAL Windows Owner Dashboard (Phase 1 — Financial & Field Operations Release)  
**Support & Privacy Contact:** support@forgestacklabs.com

---

## 1. Who We Are & Scope of This Policy

PEWAL is a business-to-business (B2B) project ledger and field operations platform developed and operated by **Forgestack Labs LLP** ("Forgestack Labs", "we", "our", or "us"), headquartered in Mangaluru, Karnataka, India.

This Privacy Policy applies to authorized personnel (such as business owners, administrators, and field supervisors) of subscribing client organizations using **PEWAL Phase 1**, and is designed to comply with Google Play User Data policies and **India's Digital Personal Data Protection Act, 2023 (DPDP Act)** and applicable rules thereunder.

**Roles Under the DPDP Act:**
* For business, project, and workforce ledger data entered into a client organization's workspace, your subscribing organization acts as the **Data Fiduciary** determining the purpose and means of processing, and **Forgestack Labs LLP** acts as a **Data Processor** processing such data strictly on the organization's instructions.
* For direct platform administration, security logs, support communications, and website/privacy inquiries addressed to us, **Forgestack Labs LLP** acts as the **Data Fiduciary**.

**Phase 1 Feature Notice (Photo Receipts Disabled):** PEWAL Phase 1 does not capture new photo receipts or upload receipt images. Previously stored receipt data and pending receipt operations, where present, may remain locally to prevent data loss. Receipt uploads remain disabled. If photo receipt functionality is enabled in a future release, this Privacy Policy will be updated and notified prior to activation.

---

## 2. Personal & Operational Data We Collect

PEWAL collects only the minimum data necessary to operate your organization's project ledger, enable offline-first field synchronization, and secure authorized accounts:

* **Account & Authentication Data:** User name, employee/login identifier, assigned role (e.g., Owner/Administrator or Field Supervisor), organization/account identifier, securely hashed PIN/authentication credentials, session tokens, and server-side token revocation records.
* **Business & Project Ledger Data:** Operational records entered by authorized personnel on behalf of their organization, including project records, expenses, worker names and attendance counts, manager and worker advances, payment settlements, notes, and synchronization/audit timestamps.
* **Technical, Sync & Security Data:** Offline outbox synchronization state, authentication rate-limiting counters, edge security metadata (such as IP-based geographic/WAF access controls), and strictly local diagnostic logs used to maintain service reliability and prevent unauthorized access.
* **Support Communications:** Information you voluntarily provide when contacting **support@forgestacklabs.com** for technical assistance, account inquiries, or privacy requests.

**Data Not Collected in Phase 1:** PEWAL does not capture new camera images or photo receipts, upload photos or receipt images, or collect precise GPS location, device contacts, SMS/call logs, financial card details, advertising identifiers, or cross-app behavioral tracking data. PEWAL contains no third-party advertising SDKs.

---

## 3. Purpose & Lawful Basis of Processing (DPDP Act Compliance)

We process personal data strictly for specified, explicit, and legitimate purposes:

1. Authenticating authorized users, enforcing role-based access controls, and executing server-side session revocation.
2. Recording, calculating, and synchronizing organization-owned project ledger and field operations entries across authorized Windows and Android devices (including offline queueing and conflict-safe sync).
3. Protecting accounts and infrastructure against brute-force logins, abuse, and unauthorized access.
4. Providing technical support via **support@forgestacklabs.com** and complying with applicable legal, accounting, and regulatory obligations.

Under the **DPDP Act, 2023**, processing is carried out on the basis of:
* **Verifiable authorization / consent** provided by the subscribing organization or Data Principal; and/or
* **Certain legitimate uses under Section 7 of the DPDP Act**, including processing necessary for employment and workplace operational purposes, compliance with legal obligations, and safeguarding systems against unauthorized access.

We do **not** sell, rent, trade, or share personal data for advertising, marketing, or third-party profiling.

---

## 4. Infrastructure Sub-Processors, Distribution & Cross-Border Processing

To deliver, host, and secure PEWAL, we engage vetted third-party providers bound by strict security and confidentiality obligations:

* **Cloudflare, Inc.:** Edge API delivery, HTTPS/TLS encryption, India-only geographic/WAF access controls, and authentication rate limiting.
* **PingCAP (TiDB Cloud):** Managed relational database infrastructure storing operational and authentication records, hosted on AWS in the United States (us-east-1).
* **Google LLC (Google Play):** Distribution of the PEWAL Android application under Google Play's standard terms (Google Play does not receive or process PEWAL financial ledger records).

Infrastructure providers process data solely to host, deliver, and secure PEWAL and are prohibited from using PEWAL data for their own marketing purposes. Although API access is restricted to India, database storage and edge routing involve cross-border processing outside India (including in the United States). All cross-border transfers are conducted in compliance with Section 16 of the DPDP Act, 2023, and data is not transferred to any country or territory restricted by the Central Government of India.

---

## 5. Reasonable Security Safeguards & Breach Notification

In compliance with the DPDP Act's requirement for reasonable security safeguards, we maintain technical and organizational measures designed to protect data against unauthorized access, loss, or alteration:

* **Encryption in Transit:** All communication between PEWAL clients and backend APIs is encrypted via HTTPS/TLS.
* **Device Credential & Local Data Protection:** Access tokens and sensitive local session data are stored using OS-protected secure storage (Android Keystore / Windows Credential Manager), and local offline ledger records on Android are protected with AES-256 database encryption (SQLCipher).
* **Least-Privilege Controls:** Database runtime access is restricted to strictly required operations, authentication credentials are stored in hashed form, and online sign-out triggers server-side token revocation.
* **Personal Data Breach Notification:** In the event of a personal data breach affecting PEWAL, Forgestack Labs LLP will promptly investigate, take containment and remediation measures, and notify affected client organizations—and, where Forgestack Labs LLP acts as Data Fiduciary, affected Data Principals and the Data Protection Board of India—in accordance with the DPDP Act, 2023 and applicable rules.

---

## 6. Data Principal Rights Under the DPDP Act, 2023

Under the DPDP Act, 2023 (including Sections 6 and 11 to 14), eligible Data Principals have the right to:

* **Right to Access Information:** Request a summary of personal data processed, processing activities undertaken, and the identities of Data Processors or third parties with whom such data has been shared.
* **Right to Correction, Completion, Updating & Erasure:** Request correction of inaccurate or misleading personal data, completion/updating of incomplete data, or erasure of personal data no longer necessary for the specified purpose (subject to organization ownership and statutory retention obligations).
* **Right to Withdraw Consent:** Where processing is based on consent, withdraw consent at any time (noting that withdrawing consent may restrict or terminate access to the PEWAL application).
* **Right of Grievance Redressal:** Raise concerns or complaints regarding data handling with our Grievance Officer and receive timely redressal prior to approaching the Data Protection Board of India.
* **Right to Nominate:** Nominate another individual to exercise your rights under the DPDP Act in the event of death or incapacity.

To exercise any of these rights, contact your organization's PEWAL Administrator or email **support@forgestacklabs.com**.

---

## 7. Data Retention, Account Offboarding & Data Deletion {#data-deletion}

* **Retention:** Personal and operational records are retained only for as long as the subscribing client organization's PEWAL workspace remains active, or as required by applicable Indian financial, tax, and statutory record-keeping laws. Local offline data is protected by encryption and account-scoped access controls. Signing out revokes the active session but may retain encrypted offline records and pending synchronization operations to prevent data loss. Local application data can be removed through approved device-data clearing or uninstallation procedures.
* **How to Request Account or Data Deletion:**
  1. **Through Your Organization Administrator:** Because PEWAL is a B2B enterprise platform, field supervisor and staff accounts are managed by your subscribing organization's administrator, who can initiate account deactivation and offboarding.
  2. **Direct Request to Forgestack Labs LLP:** An authorized organization administrator or an individual user may submit an account deactivation or personal data deletion request by emailing **support@forgestacklabs.com** with the subject line `"PEWAL Data Deletion Request"`, specifying your organization name, registered user name/identifier, and the scope of the request.
* **Processing Timeline & Legal Exceptions:** We verify the requester's identity and organization authority (and coordinate with the relevant client Data Fiduciary where applicable) and fulfill eligible deletion or anonymization requests within **30 days**. Certain financial ledger entries or audit logs owned by your client organization—or required to be retained under Indian law—may be retained strictly as required by statutory obligations, with unnecessary personal identifiers removed or anonymized where feasible.

---

## 8. Children's Privacy

In accordance with **Section 9 of the DPDP Act, 2023**, PEWAL is a commercial B2B workplace application intended solely for authorized adults aged **18 years and older**. We do not knowingly collect or process personal data of children under 18. If you believe data of a minor has been inadvertently provided, contact **support@forgestacklabs.com** for prompt deletion.

---

## 9. Changes to This Privacy Policy

We may update this Privacy Policy to reflect legal, operational, or feature updates (including the future introduction of photo receipt attachments). Material updates will be published at `https://forgestacklabs.com/pewal/privacy` with a revised "Last Updated" date and communicated to subscribing client organizations (such as via email or in-app notice).

---

## 10. Support, Privacy Inquiries & Grievance Officer

For technical support, privacy questions, DPDP Data Principal rights requests, data deletion requests, or grievances, please contact:

* **Support & Privacy Email:** support@forgestacklabs.com
* **Grievance Officer:** Sriharsha, Co-Founder & CEO
* **Entity:** Forgestack Labs LLP (LLPIN: ACU-3315)
* **Location:** Mangaluru, Karnataka, India
* **Website:** https://forgestacklabs.com

We will acknowledge grievances and privacy requests promptly and aim to resolve them within the timelines prescribed under the DPDP Act, 2023 (and in any event within 30 days).
