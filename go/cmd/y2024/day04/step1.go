package day04

import (
	"fmt"

	"github.com/spf13/cobra"
	// "github.com/reedlauber/adventofcode/pkg/helpers"
)

var Step1Cmd = &cobra.Command{
  Use:   "step1",
  Short: "Runs AoC solutions for 2024, day 4, step 1",
  Run: func(c *cobra.Command, args []string) {
		fmt.Println("2024, Day 4, Step 1")
  },
}
