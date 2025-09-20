
import { sub, format } from 'date-fns';
import type { ComplianceRequirement } from './types';

const now = new Date();

export const complianceRequirements: ComplianceRequirement[] = [
    {
        id: '1',
        requirementNumber: '1',
        requirement: 'Scope',
        actions: 0,
        isParent: true,
    },
    {
        id: '2',
        requirementNumber: '2',
        requirement: 'Normative References',
        actions: 0,
        isParent: true,
    },
    {
        id: '3',
        requirementNumber: '3',
        requirement: 'Terms and definitions',
        actions: 0,
        isParent: true,
    },
    {
        id: '4',
        requirementNumber: '4',
        requirement: 'Context of the organization',
        actions: 0,
        isParent: true,
        children: [
            {
                id: '4.1',
                requirementNumber: '4.1',
                requirement: 'Understanding the organization and its context',
                fulfillmentNote: 'We have determined our external and internal issues that are relevant to our purpose and strategic direction and that affect our ability to achieve the intended result(s) of its quality management system. A bi-annual analysis is conducted based on the following data: company business plan targets and Management Review',
                lastReviewDate: new Date('2019-02-06'),
                lastReviewStatus: 'Complete, in compliance',
                nextReviewDate: new Date('2020-02-06'),
                actions: 0,
            },
            {
                id: '4.2',
                requirementNumber: '4.2',
                requirement: 'Understanding the needs and expectations of interested parties',
                fulfillmentNote: 'Douglas Autotech monitors and reviews information about these interested parties and their relevant requirements. This review is performed as part of the sales, planning and Management Review processes.',
                lastReviewDate: new Date('2019-08-13'),
                lastReviewStatus: 'Review In-Process',
                nextReviewDate: new Date('2021-06-15'),
                actions: 0,
            },
            {
                id: '4.3',
                requirementNumber: '4.3',
                requirement: 'Determining the scope of the quality management system',
                fulfillmentNote: 'Document Control System',
                lastReviewDate: new Date('2019-08-01'),
                lastReviewStatus: 'Complete, in compliance',
                nextReviewDate: new Date('2021-05-20'),
                actions: 0,
            },
            {
                id: '4.3.1',
                requirementNumber: '4.3.1',
                requirement: 'Determining the scope of the quality management system - supplemental',
                fulfillmentNote: 'Supporting functions, whether on-site or remote (such as design centers, corporate headquarters, and distribution centers), are included in the scope of the Quality Management System (QMS). As a full-service supplier, we adhere to all elements of the co-standards with no exclusions for design.',
                lastReviewDate: new Date('2019-08-01'),
                lastReviewStatus: 'Complete, in compliance',
                nextReviewDate: new Date('2021-05-20'),
                actions: 0,
            },
            {
                id: '4.3.2',
                requirementNumber: '4.3.2',
                requirement: 'Customer-specific requirements',
                fulfillmentNote: 'Customer-specific requirements have been evaluated and are included in the scope of the organizations quality management system.',
                lastReviewDate: new Date('2020-09-11'),
                lastReviewStatus: 'Complete, in compliance',
                nextReviewDate: new Date('2021-09-11'),
                actions: 0,
            },
             {
                id: '4.4',
                requirementNumber: '4.4',
                requirement: 'Quality management system and its processes',
                lastReviewDate: undefined,
                lastReviewStatus: undefined,
                nextReviewDate: new Date('2021-05-20'),
                actions: 0,
                children: [
                    {
                        id: '4.4.1.1',
                        requirementNumber: '4.4.1.1',
                        requirement: 'Conformance of Products and Processes',
                        fulfillmentNote: 'We have established, implemented, maintained and continually improve a quality management system, including the processes needed and their interactions, in accordance with the requirements of this international Standard. We have determined the processes needed for the quality management system and their application throughout the organization, and has: a) determined the inputs required and the outputs expected from these processes, b) determined the sequence and interaction of these processes',
                        actions: 0,
                    }
                ]
            },
        ]
    }
];
